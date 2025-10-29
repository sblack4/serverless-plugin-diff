# Installation and Usage Guide

## Quick Start

### 1. Install the Plugin

```bash
npm install --save-dev serverless-plugin-diff-v4
```

### 2. Add to Your serverless.yml

```yaml
plugins:
  - serverless-plugin-diff-v4
```

### 3. Use the Plugin

The plugin runs automatically after packaging, or you can run it manually:

```bash
# Package your service
sls package

# Run diff manually
sls diff

# Or with specific stage/region
sls diff --stage prod --region us-west-2
```

## Using npm link for Development

If you want to test the plugin locally before publishing:

### 1. Link the Plugin

```bash
cd /path/to/serverless-plugin-diff-v4
npm link
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Link in Your Project

```bash
cd /path/to/your-serverless-project
npm link serverless-plugin-diff-v4
```

### 4. Test

```bash
sls package
sls diff
```

## Features

- ✅ Serverless Framework v4.x compatibility
- ✅ Automatic execution after packaging
- ✅ Manual execution with `sls diff` command
- ✅ Variable resolution using `provider.resolveVariable`
- ✅ Nested stack support via globbing
- ✅ Better CloudFormation diffing with `cfn-diff`
- ✅ Graceful error handling
- ✅ Clear error messages for missing stacks

## Requirements

- Serverless Framework v4.x
- AWS credentials configured
- Deployed stack to compare against

## Troubleshooting

### "No local template found"
Run `sls package` first to generate the CloudFormation template.

### "Stack does not exist"
Deploy your stack first with `sls deploy`.

### "Could not resolve variable"
The plugin will log warnings for unresolved variables and continue. Check your variable syntax.

## Migration from v3

1. Uninstall old plugin: `npm uninstall serverless-plugin-diff`
2. Install new plugin: `npm install --save-dev serverless-plugin-diff-v4`
3. Update your `serverless.yml` to use `serverless-plugin-diff-v4`
4. The plugin now runs automatically after packaging
