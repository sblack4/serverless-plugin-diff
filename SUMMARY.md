# Serverless Plugin Diff v4 - Complete Implementation

## Overview

This is a complete fork and update of the original `serverless-plugin-diff` for Serverless Framework v4 compatibility. The plugin compares local CloudFormation templates against deployed AWS stacks.

## What Was Updated

### Core Changes
- **Package Name**: Changed to `serverless-plugin-diff-v4`
- **Version**: Bumped to `4.0.0`
- **Peer Dependencies**: Updated to require Serverless Framework v4.x
- **Hook Timing**: Changed from `before:package:initialize` to `after:package:finalize`
- **Variable Resolution**: Replaced deprecated `serverless.variables.getValueFromSource` with `provider.resolveVariable`
- **Diff Engine**: Replaced `json-diff` with `cfn-diff` for better CloudFormation comparisons

### New Features
- **Nested Stack Support**: Added globbing support for `nested-stack-*.json` files
- **Async/Await**: Full async support for better error handling
- **Variable Resolution**: Automatic resolution of Serverless variables in templates
- **Better Error Handling**: Clear error messages for missing stacks and templates

## File Structure

```
serverless-plugin-diff-v4/
├── lib/
│   └── index.js              # Main plugin code
├── example/
│   └── README.md             # Example usage instructions
├── test/                     # Original test files (preserved)
├── .gitignore               # Git ignore rules
├── CHANGELOG.md             # Updated changelog
├── INSTALLATION.md          # Installation and usage guide
├── LICENSE                  # MIT license
├── README.md                # Updated documentation
├── SUMMARY.md               # This file
├── example-handler.js       # Example Lambda handler
├── example-serverless.yml   # Example serverless.yml
├── package.json             # Updated dependencies and metadata
└── yarn.lock                # Lock file
```

## Key Implementation Details

### Plugin Class (`lib/index.js`)
- **Class Name**: `ServerlessPluginDiff`
- **Hooks**: `after:package:finalize` for automatic execution
- **Commands**: `diff` command for manual execution
- **Dependencies**: `cfn-diff`, `aws-sdk`, `glob`

### Variable Resolution
- Uses `provider.resolveVariable()` with proper async/await
- Handles unresolved variables gracefully with warnings
- Supports all Serverless variable types

### Nested Stack Support
- Automatically detects `nested-stack-*.json` files
- Merges nested stacks into the main template
- Graceful fallback if no nested stacks exist

### Error Handling
- Clear error messages for missing templates
- Helpful messages for missing deployed stacks
- Graceful handling of AWS API errors

## Usage

### Installation
```bash
npm install --save-dev serverless-plugin-diff-v4
```

### Configuration
```yaml
# serverless.yml
plugins:
  - serverless-plugin-diff-v4
```

### Execution
```bash
# Automatic (after packaging)
sls package

# Manual
sls diff

# With options
sls diff --stage prod --region us-west-2
```

## Testing

The plugin includes example files for testing:
- `example-serverless.yml`: Basic Serverless configuration
- `example-handler.js`: Simple Lambda function
- `example/README.md`: Detailed usage instructions

## Dependencies

- **cfn-diff**: ^0.0.1 (CloudFormation diffing)
- **aws-sdk**: ^2.6.15 (AWS SDK)
- **glob**: ^8.0.3 (File globbing for nested stacks)
- **serverless**: ^4.0.0 (Peer dependency)

## Migration Path

1. Uninstall old plugin: `npm uninstall serverless-plugin-diff`
2. Install new plugin: `npm install --save-dev serverless-plugin-diff-v4`
3. Update `serverless.yml` to use `serverless-plugin-diff-v4`
4. Test with `sls package && sls diff`

## Next Steps

1. Test the plugin with your Serverless v4 projects
2. Report any issues or bugs
3. Consider publishing to npm as `serverless-plugin-diff-v4`
4. Add more comprehensive tests if needed

The plugin is now ready for use with Serverless Framework v4!
