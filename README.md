# Inline List Edit for EspoCRM

Inline List Edit adds fast, focused field editing directly to EspoCRM record
list views. It keeps EspoCRM's native navigation, validation and permissions
while reducing the need to open a full record form for small updates.

Current version: **0.3.0**. See the [release notes and download](https://github.com/AlexisSantin/espocrm-inline-edit/releases/tag/v0.3.0).

## Features

### Edit from a list view

- Hovering an editable cell displays a subtle outline and an edit button.
- Clicking the edit button opens the field editor.
- Clicking unused space inside a cell also opens the editor.
- Clicking existing content keeps EspoCRM's native behavior. Links still open
  their record, email links remain email links, and other native actions keep
  priority.
- Only one field can be edited at a time.

### Focused editing workflow

- While a field is open, edit buttons and hover outlines are hidden from the
  other cells.
- Clicking outside the editor validates and saves the current value.
- The same click does not immediately open another editor. Click the next cell
  again when ready to edit it.
- The blue check button validates and saves.
- The cancel button discards the current change.
- Opening and closing a field without changing its value does not send an
  unnecessary save request or display a misleading “Saved” notification.

### Adaptive editors

Editors are measured from their content and allowed to extend beyond narrow
table columns without changing the row height.

The sizing logic handles:

- short and long text;
- text areas and descriptions;
- names and other composite fields;
- enums and multi-enums;
- checkboxes;
- email addresses;
- phone numbers;
- links and parent links;
- link-multiple fields;
- Teams and Assigned Users;
- autocomplete results and relation selectors.

Dropdowns account for their longest available option, not only the currently
selected value. Relation selectors also account for selected and suggested
record names. Editors remain constrained to the available viewport.

### Pipeline-aware updates

When a Pipeline is changed inline, the extension mirrors EspoCRM's full edit
form and assigns the first valid stage of the new pipeline. This prevents a
stage from the previous pipeline being submitted with the new pipeline.

### EspoCRM-native behavior

Inline List Edit uses EspoCRM's native field views and save flow. This means
that required fields, field validators, relation selectors, custom field
views and server-side business rules continue to apply.

## Permissions and ACL

The extension does not grant additional access.

Before displaying an edit control, it checks:

- whether the user can edit the entity type;
- whether the user can edit the specific record;
- field-level forbidden lists from the user's role;
- read-only and disabled fields;
- fields with the `inlineEditDisabled` parameter;
- entities whose client definitions set `editDisabled`;
- dynamic logic `readOnly` and `readOnlySaved` rules, evaluated against the
  row with EspoCRM's own condition engine;
- locked records.

Dynamic logic `required` rules are applied to the inline editor as they are in
the full form. The attributes read by these rules are loaded with the list,
even when they are not displayed as columns. A dynamic rule that cannot be
evaluated locks the field rather than allowing an edit the full form might
refuse.

Every update is then sent through EspoCRM's native record API. Server-side ACL,
field validation and business rules remain authoritative even if a frontend
request is crafted manually.

## Administration

After installation, open:

**Administration → Customization → Inline List Edit**

The **Activation** panel decides where inline editing is available:

- **Enable inline list editing** — global on/off switch.
- **Enable in Administration** — enables inline editing in Administration lists
  independently from regular record lists. It remains subject to entity
  compatibility and ACL.
- **Enable for all entities** — enables the extension for every compatible
  entity.
- **Enabled entities** — when the previous option is disabled, selects exactly
  which entities can use inline editing.

The entity selector lists enabled EspoCRM object entities and supports both
standard and custom entities.

![Inline List Edit administration settings](docs/screenshots/administration-settings.png)

After a first installation, inline editing is enabled for all compatible
record-list entities, while Administration lists remain disabled until
**Enable in Administration** is turned on. Administrators can then restrict
regular record lists to a selected set of entities.

The settings are stored under these EspoCRM configuration keys:

| Setting | Key | Default |
| --- | --- | --- |
| Enable inline list editing | `inlineListEditEnabled` | `true` |
| Enable in Administration | `inlineListEditAdminEnabled` | `false` |
| Enable for all entities | `inlineListEditAllEntities` | `true` |
| Enabled entities | `inlineListEditEntityList` | `[]` |

`inlineListEditEntityList` is used only when
`inlineListEditAllEntities` is disabled. Selection-mode lists are left
unchanged; inline editing is attached to record list views.

### Options for each user

The **Options** panel sets two options for everyone. For each one,
**Users can change it** decides whether users may choose for themselves.

| Option | Default | When off |
| --- | --- | --- |
| Edit fields directly in lists | On | Lists are as in EspoCRM for that user |
| Start editing with a click on the empty space of a cell | On | Only the pencil button opens the editor |

- An option users can change shows in their **Preferences → User
  Interface**. A user who has not chosen follows the administrator's value,
  even after the administrator changes it; only a different choice is kept.
- When **Users can change it** is unticked, the option leaves the Preferences
  and the administrator's value applies to everyone, whatever they had chosen
  before.
- When **Enable inline list editing** is off, the options also leave the
  Preferences.

Turning off the click on empty cell space leaves a click on the row to its
usual action, for example the quick view of the Quick View extension.

| Setting | Key | Default |
| --- | --- | --- |
| Edit fields directly in lists | `inlineListEditActive` | `true` |
| Users can change it | `inlineListEditActiveUserEditable` | `true` |
| Start editing with a click on the empty space of a cell | `inlineListEditCellClick` | `true` |
| Users can change it | `inlineListEditCellClickUserEditable` | `true` |

## Installation

1. Download `inline-list-edit-0.3.0.zip` from the
  [v0.3.0 GitHub release](https://github.com/AlexisSantin/espocrm-inline-edit/releases/tag/v0.3.0),
   or choose the asset from the [latest release](https://github.com/AlexisSantin/espocrm-inline-edit/releases/latest).
2. In EspoCRM, open **Administration → Extensions**.
3. Upload the ZIP file.
4. Install the extension.
5. Reload EspoCRM in the browser.
6. Configure activation and entity scope under
   **Administration → Customization → Inline List Edit**.

Do not unzip the package before uploading it to EspoCRM.

### Upgrade

Download the newer ZIP and install it from **Administration → Extensions**.
Existing Inline List Edit settings are preserved. Upgrading from 0.2 adds the
options, on for everyone, so nothing changes for users.

### Uninstall

Uninstall the extension from **Administration → Extensions**. The extension's
configuration keys are removed. The users' own choices stay in their
preferences and apply again after a reinstallation. CRM records are not
modified or deleted.

## Requirements and compatibility

- EspoCRM `>= 9.3.0`.
- PHP `>= 8.3`.
- A browser supported by the installed EspoCRM version. This project does not
  maintain a separate browser support matrix.

The installable manifest declares the EspoCRM and PHP requirements above.
Version 0.3.0 has been developed and tested against EspoCRM 10.0.3 and
10.0.11.

Because the extension integrates with native frontend field views, test it on
a staging instance before upgrading EspoCRM to a new major version.

## Usage

In a record list view, hover an editable cell and use its pencil control, or
click unused space inside the cell (unless that
[option](#options-for-each-user) is off). Native links and other controls
retain their normal EspoCRM behavior.

| Action | Result |
| --- | --- |
| Hover an editable cell | Shows a subtle border and edit button |
| Click the edit button | Opens inline editing |
| Click empty cell space | Opens inline editing |
| Click native linked content | Keeps the original EspoCRM action |
| Click the blue check | Validates and saves |
| Click cancel | Discards the current change |
| Click outside after a change | Validates and saves, then closes |
| Click outside without a change | Closes without saving |
| Click another cell while editing | Saves the current field only |
| Click that other cell again | Opens its editor |
| Focus the edit button and press Enter or Space | Opens inline editing |
| Press Ctrl+Enter in an editor | Validates and saves (EspoCRM native) |
| Press Escape in an editor | Discards the current change (EspoCRM native) |

Opening another field while an editor is open never discards the pending
change: the active field is validated and saved first.

## Troubleshooting

### The edit button is not displayed

Check that:

- Inline List Edit is enabled globally;
- **Enable in Administration** is turned on when editing an Administration
  list;
- the entity is enabled in the extension settings;
- the user's role grants edit access to the entity, record and field;
- the record is not locked;
- the field is not read-only;
- the field does not use the `inlineEditDisabled` parameter;
- no dynamic logic rule makes the field read-only for this record;

### A value is rejected

The extension deliberately keeps EspoCRM validation. Try the same value in the
full edit form and inspect EspoCRM logs if the server rejects it:

```text
data/logs/
```

### Changes are not visible after installation

Reload the browser without cache. Depending on the browser, use
`Ctrl+Shift+R` or `Ctrl+F5`.

## Repository structure

This repository is based on the official
[EspoCRM extension template](https://github.com/espocrm/ext-template).
The development tooling is intentionally kept in the repository; it is not
included in the installable ZIP.

Important paths:

```text
src/                 Extension source code
src/files/           Files installed into EspoCRM
src/scripts/         Install and uninstall scripts
src/tests/           JavaScript behavior tests
extension.json       Extension metadata used by the build
package.json         Node.js scripts and package version
build/               Generated ZIP packages, ignored by Git
site/                Local EspoCRM development instance, ignored by Git
compose.yaml         Local MariaDB and EspoCRM development services
```

The installable package contains:

```text
LICENSE
manifest.json
files/
scripts/
tests/
```

## Development

### Prerequisites

- Node.js 18 or newer
- npm 8 or newer
- PHP 8.3 or newer
- Composer
- Docker with Docker Compose

### Local setup

```bash
npm install
cp config-default.json config.json
docker compose up -d db
npm run all
docker compose up -d web
```

EspoCRM is then available at `http://localhost:8080`.

The default Docker credentials are intended for local development only.

### Daily workflow

Develop only in `src`. Never edit the generated `site` copy directly.

```bash
# Copy source changes into the local EspoCRM instance.
npm run sync

# Run this as well when metadata changes.
npm run clear-cache

# Run the JavaScript behavior tests (every `src/tests/*.test.js` file).
npm test

# Build the installable package.
npm run extension
```

The generated package is written to `build/`.

For PHP static analysis after the local EspoCRM site and Composer dependencies
have been prepared, run:

```bash
npm run sa
```

The committed behavior coverage is currently in `src/tests/`; the repository
does not include product-specific PHP unit or integration test cases.

## Contributing

Issues and pull requests are welcome.

When contributing:

1. Keep changes in `src`.
2. Preserve EspoCRM's native interactions where possible.
3. Respect frontend and server-side ACL.
4. Inspect the implementation in the supported EspoCRM version before
   overriding a field or record view.
5. Add or update tests for behavior changes.
6. Run `npm test` and build the extension with `npm run extension` before
   opening a pull request.

## Releasing

The package version is read from `package.json`. The active
`.github/workflows/release.yml` workflow runs when a matching `v*` tag is
pushed. It installs the pinned dependencies, runs `npm test`, builds the
installable ZIP, verifies that the tag matches `package.json`, and creates a
published GitHub Release with the ZIP attached and a SHA-256 checksum.

For a release:

1. Update `package.json`, `CHANGELOG.md` and the supported-version notes in
   this README.
2. Run `npm test` and `npm run extension` locally if desired.
3. Commit and push the changes to the default branch.
4. Create and push the matching `v<version>` tag:

   ```bash
   git tag v<version>
   git push origin v<version>
   ```

5. Monitor the **Actions** run. When it succeeds, the **Releases** page
   contains `inline-list-edit-<version>.zip` for download.

The [v0.3.0 release](https://github.com/AlexisSantin/espocrm-inline-edit/releases/tag/v0.3.0)
already includes its downloadable ZIP asset.

## Support

Use [GitHub Issues](https://github.com/AlexisSantin/espocrm-inline-edit/issues)
for reproducible bugs and feature requests. When reporting a problem, include:

- the Inline List Edit version;
- the EspoCRM version;
- the browser;
- the field type;
- reproduction steps;
- relevant browser-console or EspoCRM log messages.

## License

Copyright (C) 2026 Alexis SANTIN.

Inline List Edit is free software licensed under the
[GNU Affero General Public License v3.0 or later](LICENSE), the same license as
EspoCRM. Versions up to 0.2.0 were released under GPL-3.0-or-later.

## Author

Created by Alex Santin.
