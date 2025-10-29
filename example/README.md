# Example Usage

This directory contains an example Serverless Framework v4 project that demonstrates how to use `serverless-plugin-diff-v4`.

## Setup

1. Install the plugin:
```bash
npm install --save-dev serverless-plugin-diff-v4
```

2. Copy the example files to your project:
```bash
cp example-serverless.yml serverless.yml
cp example-handler.js handler.js
```

3. Install dependencies:
```bash
npm install
```

## Usage

1. Package your service:
```bash
sls package
```

2. Deploy your service (first time):
```bash
sls deploy
```

3. Make changes to your `serverless.yml` or `handler.js`

4. Package again:
```bash
sls package
```

5. Run the diff:
```bash
sls diff
```

The plugin will automatically run after packaging, or you can run it manually with the `diff` command.

## What the Plugin Does

- Compares your local CloudFormation template against the deployed stack
- Shows differences between local and deployed resources
- Resolves Serverless variables in your template
- Supports nested stacks if you have them
- Provides clear error messages if the stack doesn't exist

## Expected Output

When you run `sls diff`, you should see output like:

```
Serverless: Comparing against deployed stack: example-serverless-diff-dev
Serverless: No changes detected.
```

Or if there are changes:

```
Serverless: Comparing against deployed stack: example-serverless-diff-dev
Serverless: Changes:
[Resource changes shown here]
```
