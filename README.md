[![serverless](http://public.serverless.com/badges/v4.svg)](http://www.serverless.com)

# Serverless CloudFormation Diff v4

## Overview

Plugin for Serverless Framework v4.x which compares your local AWS CloudFormation templates against deployed ones.

This is a fork of the original `serverless-plugin-diff` updated for Serverless Framework v4 compatibility.

## Key Changes for v4

- Updated to use `after:package:finalize` hook instead of `before:package:initialize`
- Replaced deprecated `serverless.variables.getValueFromSource` with `provider.resolveVariable`
- Added support for nested stacks via globbing
- Updated to use `json-diff` for CloudFormation template comparison
- Improved error handling and variable resolution

## Usage

```bash
serverless diff --stage REPLACEME [--region REPLACEME]
```

The plugin will automatically run after packaging, or you can run it manually with the `diff` command.

## Install

Execute npm install in your Serverless project.

```bash
npm install --save-dev serverless-plugin-diff-v4
```

Add the plugin to your `serverless.yml` file

```yml
plugins:
  - serverless-plugin-diff-v4
```

## Requirements

- Serverless Framework v4.x
- AWS credentials configured
- Deployed stack to compare against

## Features

- Compares local CloudFormation templates against deployed AWS stacks
- Supports nested stacks
- Resolves Serverless variables in templates
- Uses `json-diff` for CloudFormation template comparisons
- Graceful error handling for missing stacks or templates

## Migration from v3

If you're migrating from the original `serverless-plugin-diff`:

1. Uninstall the old plugin: `npm uninstall serverless-plugin-diff`
2. Install this version: `npm install --save-dev serverless-plugin-diff-v4`
3. Update your `serverless.yml` to use `serverless-plugin-diff-v4`
4. The plugin now runs automatically after packaging, or use `sls diff` command
