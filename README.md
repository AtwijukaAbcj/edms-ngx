[![ci](https://github.com/EDMS/workflows/ci/badge.svg)](https://github.com/EDMS/actions)
[![Crowdin](https://badges.crowdin.net/edms/localized.svg)](https://crowdin.com/project/edms)
[![Documentation Status](https://img.shields.io/github/deployments/edms/edms/github-pages?label=docs)](https://docs.edms.com)
[![codecov](https://codecov.io/gh/edms/edms/branch/main/graph/badge.svg?token=VK6OUPJ3TY)](https://codecov.io/gh/edms/edms)
[![Chat on Matrix](https://matrix.to/img/matrix-badge.svg)](https://matrix.to/#/%23edmsngx%3Amatrix.org)
[![demo](https://cronitor.io/badges/ve7ItY/production/W5E_B9jkelG9ZbDiNHUPQEVH3MY.svg)](https://demo.edms.com)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/EDMS/blob/main/resources/logo/web/png/White%20logo%20-%20no%20background.png" width="50%">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/EDMS/raw/main/resources/logo/web/png/Black%20logo%20-%20no%20background.png" width="50%">
    <img src="https://github.com/EDMS/raw/main/resources/logo/web/png/Black%20logo%20-%20no%20background.png" width="50%">
  </picture>
</p>

<!-- omit in toc -->

# EDMS

EDMS is a document management system that transforms your physical documents into a searchable online archive so you can keep, well, _less paper_.

EDMS is the official successor to the original [Edms](https://github.com/the-edms-project/edms) & [Edms-ng](https://github.com/jonaswinkler/edms-ng) projects and is designed to distribute the responsibility of advancing and supporting the project among a team of people. [Consider joining us!](#community-support)

Thanks to the generous folks at [DigitalOcean](https://m.do.co/c/8d70b916d462), a demo is available at [demo.edms.com](https://demo.edms.com) using login `demo` / `demo`. _Note: demo content is reset frequently and confidential information should not be uploaded._

- [Features](#features)
- [Getting started](#getting-started)
- [Contributing](#contributing)
  - [Community Support](#community-support)
  - [Translation](#translation)
  - [Feature Requests](#feature-requests)
  - [Bugs](#bugs)
- [Related Projects](#related-projects)
- [Important Note](#important-note)

<p align="right">This project is supported by:<br/>
  <a href="https://m.do.co/c/8d70b916d462" style="padding-top: 4px; display: block;">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://opensource.nyc3.cdn.digitaloceanspaces.com/attribution/assets/SVG/DO_Logo_horizontal_white.svg" width="140px">
      <source media="(prefers-color-scheme: light)" srcset="https://opensource.nyc3.cdn.digitaloceanspaces.com/attribution/assets/SVG/DO_Logo_horizontal_blue.svg" width="140px">
      <img src="https://opensource.nyc3.cdn.digitaloceanspaces.com/attribution/assets/SVG/DO_Logo_horizontal_black_.svg" width="140px">
    </picture>
  </a>
</p>

# Features

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/edms/edms/main/docs/assets/screenshots/documents-smallcards-dark.png">
<source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/edms/edms/main/docs/assets/screenshots/documents-smallcards.png">
<img src="https://raw.githubusercontent.com/edms/edms/main/docs/assets/screenshots/documents-smallcards.png">
</picture>

A full list of [features](https://docs.edms-ngx.com/#features) and [screenshots](https://docs.edms-ngx.com/#screenshots) are available in the [documentation](https://docs.edms-ngx.com/).

# Getting started

The easiest way to deploy edms is `docker compose`. The files in the [`/docker/compose` directory](https://github.com/EDMS/tree/main/docker/compose) are configured to pull the image from the GitHub container registry.

If you'd like to jump right in, you can configure a `docker compose` environment with our install script:

```bash
bash -c "$(curl -L https://raw.githubusercontent.com/edms/edms/main/install-edms.sh)"
```

More details and step-by-step guides for alternative installation methods can be found in [the documentation](https://docs.edms-ngx.com/setup/#installation).

Migrating from Edms-ng is easy, just drop in the new docker image! See the [documentation on migrating](https://docs.edms.com/setup/#migrating-to-edms) for more details.

<!-- omit in toc -->

### Documentation

The documentation for EDMS is available at [https://docs.edms-ngx.com](https://docs.edms-ngx.com/).

# Contributing

If you feel like contributing to the project, please do! Bug fixes, enhancements, visual fixes etc. are always welcome. If you want to implement something big: Please start a discussion about that! The [documentation](https://docs.edms-ngx.com/development/) has some basic information on how to get started.

## Community Support

People interested in continuing the work on EDMS are encouraged to reach out here on github and in the [Matrix Room](https://matrix.to/#/#edms:matrix.org). If you would like to contribute to the project on an ongoing basis there are multiple [teams](https://github.com/orgs/edms/people) (frontend, ci/cd, etc) that could use your help so please reach out!

## Translation

EDMS is available in many languages that are coordinated on Crowdin. If you want to help out by translating EDMS into your language, please head over to https://crowdin.com/project/edms, and thank you! More details can be found in [CONTRIBUTING.md](https://github.com/EDMS/blob/main/CONTRIBUTING.md#translating-edms).

## Feature Requests

Feature requests can be submitted via [GitHub Discussions](https://github.com/EDMS/discussions/categories/feature-requests), you can search for existing ideas, add your own and vote for the ones you care about.

## Bugs

For bugs please [open an issue](https://github.com/EDMS/issues) or [start a discussion](https://github.com/EDMS/discussions) if you have questions.

# Related Projects

Please see [the wiki](https://github.com/EDMS/wiki/Related-Projects) for a user-maintained list of related projects and software that is compatible with EDMS.

# Important Note

> Document scanners are typically used to scan sensitive documents like your social insurance number, tax records, invoices, etc. **EDMS should never be run on an untrusted host** because information is stored in clear text without encryption. No guarantees are made regarding security (but we do try!) and you use the app at your own risk.
> **The safest way to run EDMS is on a local server in your own home with backups in place**.
