'use strict';

const fs = require('fs');
const path = require('path');
const glob = require('glob');
const { diff, diffString } = require('json-diff');

class ServerlessPluginDiff {
  constructor(serverless, options) {
    this.serverless = serverless;
    this.options = options;

    this.commands = {
      diff: {
        usage: 'Compares local AWS CloudFormation templates against deployed ones',
        lifecycleEvents: ['diff'],
      },
    };

    this.hooks = {
      'after:package:finalize': this.diff.bind(this),
      'before:diff:diff': this.diff.bind(this),
    };

    this.options.stage = this.options.stage
      || (this.serverless.service.defaults && this.serverless.service.defaults.stage)
      || 'dev';
    this.options.region = this.options.region
      || (this.serverless.service.defaults && this.serverless.service.defaults.region)
      || 'us-east-1';
  }

  async diff() {
    const servicePath = this.serverless.config.servicePath;
    const templatePath = path.join(servicePath, '.serverless', 'cloudformation-template-update-stack.json');

    if (!fs.existsSync(templatePath)) {
      this.serverless.cli.log('No local template found. Run `sls package` first.');
      return;
    }

    try {
      const localTemplate = await this.loadLocalTemplate(templatePath);
      const stackName = this.getStackName();
      
      this.serverless.cli.log(`Comparing against deployed stack: ${stackName}`);
      
      const deployedTemplate = await this.getDeployedTemplate(stackName);
      
      // Debug: Show template info
      this.serverless.cli.log(`Local template has ${Object.keys(localTemplate.Resources || {}).length} resources`);
      this.serverless.cli.log(`Deployed template has ${Object.keys(deployedTemplate.Resources || {}).length} resources`);
      
      const differences = diff(deployedTemplate, localTemplate);

      if (!differences || Object.keys(differences).length === 0) {
        this.serverless.cli.log('No changes detected.');
      } else {
        this.serverless.cli.log('Changes detected:');
        console.log(diffString(deployedTemplate, localTemplate, { color: true }));
      }
    } catch (err) {
      this.serverless.cli.log(`Could not fetch deployed template: ${err.message}`);
    }
  }

  async loadLocalTemplate(templatePath) {
    const localTemplate = JSON.parse(fs.readFileSync(templatePath, 'utf8'));
    
    // Load nested stacks if they exist
    const nestedStacks = await this.loadNestedStacks();
    
    return {
      ...localTemplate,
      ...nestedStacks
    };
  }

  async loadNestedStacks() {
    const servicePath = this.serverless.config.servicePath;
    const nestedStackPattern = path.join(servicePath, '.serverless', 'nested-stack-*.json');
    
    try {
      const nestedStackFiles = glob.sync(nestedStackPattern);
      const nestedStacks = {};
      
      for (const file of nestedStackFiles) {
        const filename = path.basename(file, '.json');
        const content = JSON.parse(fs.readFileSync(file, 'utf8'));
        nestedStacks[filename] = content;
      }
      
      return nestedStacks;
    } catch (err) {
      this.serverless.cli.log(`Warning: Could not load nested stacks: ${err.message}`);
      return {};
    }
  }

  getStackName() {
    if (this.serverless.service.provider
      && typeof this.serverless.service.provider.stackName !== 'undefined'
      && this.serverless.service.provider.stackName !== '') {
      return this.serverless.service.provider.stackName;
    } else {
      return `${this.serverless.service.service}-${this.options.stage}`;
    }
  }

  async getDeployedTemplate(stackName) {
    try {
      const data = await this.serverless.providers.aws.request('CloudFormation', 'getTemplate', {
        StackName: stackName,
        TemplateStage: 'Processed'
      });
      return JSON.parse(data.TemplateBody);
    } catch (err) {
      if (err.code === 'ValidationError' && err.message.includes('does not exist')) {
        throw new Error(`Stack ${stackName} does not exist. Deploy your stack first.`);
      }
      throw err;
    }
  }
}

module.exports = ServerlessPluginDiff;
