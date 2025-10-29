# Changelog - serverless-plugin-diff-v4

<a name="4.0.0"></a>
## 1 January 2024: v4.0.0

Forked and updated for Serverless Framework v4.x compatibility -- [@stevenblack][@stevenblack]

### Added
- Serverless Framework v4.x compatibility
- Support for nested stacks via globbing
- Variable resolution using `provider.resolveVariable`
- `json-diff` integration for CloudFormation template comparisons
- Automatic execution after packaging with `after:package:finalize` hook
- Improved error handling for missing stacks and templates

### Changed
- Updated package name to `serverless-plugin-diff-v4`
- Replaced deprecated `serverless.variables.getValueFromSource` with `provider.resolveVariable`
- Changed hook from `before:package:initialize` to `after:package:finalize`
- Updated to use `json-diff` for CloudFormation template comparison
- Updated peer dependencies to require Serverless Framework v4.x

### Fixed
- Fixed variable resolution for Serverless Framework v4
- Improved error handling for missing deployed stacks
- Better handling of nested stack templates

---

<a name="3.0.0"></a>
## 6 February 2017: v3.0.0

Made the plugin ready for Serverless v3.* and removed custom options from the CLI command -- [@nicka][@nicka]

---

<a name="1.3.0"></a>
## 6 February 2017: v1.3.0

Remove Q package dependency and add support for upcoming `stackName` property -- [@nicka][@nicka]

---

<a name="1.2.1"></a>
## 2 December 2016: v1.2.1

Fix command usage typo within `README.md` -- [@dougmoscrop][@dougmoscrop]

---

<a name="1.2.0"></a>
## 21 November 2016: v1.2.0

Switch to `json-diff` -- [@nicka][@nicka]

---

<a name="1.1.0"></a>
## 9 November 2016: v1.1.0

Update `README.md` and `package.json` -- [@nicka][@nicka]

---

<a name="1.0.0"></a>
## 7 November 2016: v1.0.0

Initial release -- [@nicka][@nicka]

---

[@stevenblack]: https://github.com/sblack4
[@nicka]: https://github.com/nicka
[@dougmoscrop]: https://github.com/dougmoscrop
