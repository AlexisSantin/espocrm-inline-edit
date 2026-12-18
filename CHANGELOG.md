# Changelog

All notable changes to Inline List Edit are documented in this file.

The project follows [Semantic Versioning](https://semver.org/).

## [0.3.0] - 2026-12-18

### Added

- Two options in **Administration → Customization → Inline List Edit**, each
  with **Users can change it**: edit fields directly in lists, and start
  editing with a click on the empty space of a cell. Users may change them in
  **Preferences → User Interface**; a user who has not chosen follows the
  administrator's value.

### Changed

- Turning off the click on empty cell space also removes the outline shown
  on hover, so a click on the row keeps its usual action.

### Fixed

- With several extensions that add options to the Preferences, each tab of
  the Preferences was shown once per extension.

## [0.2.1] - 2026-12-09

### Changed

- The description shown in Administration → Extensions links to the source
  code, the documentation and the issues on GitHub.

## [0.2.0] - 2026-11-20

### Added

- Keyboard activation of the edit button with Enter or Space.
- Continuous integration running the JavaScript tests on Node.js 18 and 22.

### Changed

- Opening another field while an editor is open now saves the active field
  instead of discarding its pending change.
- Edit buttons hidden during an active edit are removed from the tab order.

### Fixed

- Fields with the `inlineEditDisabled` parameter could be edited inline.
- Dynamic logic `readOnly` and `readOnlySaved` rules were ignored in lists;
  dynamic `required` rules were not applied to inline editors. The
  attributes these rules read are loaded with the list even when they are
  not displayed as columns.
- Entities with `editDisabled` client definitions could be edited inline.

## [0.1.3] - 2026-08-27

### Added

- An Administration setting to enable inline editing in Administration lists,
  disabled by default.

### Changed

- Release packaging and documentation now include the Administration setting.

## [0.1.2] - 2026-07-27

### Added

- Per-entity activation settings under Administration → Customization.
- Adaptive sizing for text, enum, multi-enum, relation, email, phone, boolean
  and composite field editors.
- Empty-cell activation while preserving native links and controls.
- Pipeline-aware updates that select a valid stage when the pipeline changes.
- ACL checks for entity, record and field edit permissions.

### Changed

- Only one inline editor can be open at a time.
- Clicking outside saves the active field without immediately opening another.
- Other cell actions and hover outlines are hidden during an active edit.
- Update and cancel actions use a compact, consistent layout.
- Editors use floating layouts when narrow columns cannot contain them.

### Fixed

- Dropdowns and relation selectors being clipped by a single-row list.
- Names, Assigned Users, Teams and long enum values being truncated.
- Email and phone editors losing their save and cancel actions after adding
  another value.
- Unchanged fields producing unnecessary save requests.
- Long-text cells not opening from their empty area.
- Pipeline changes failing `pipelineStage.valid` backend validation.

[0.3.0]: https://github.com/AlexisSantin/espocrm-inline-edit/releases/tag/v0.3.0
[0.2.1]: https://github.com/AlexisSantin/espocrm-inline-edit/releases/tag/v0.2.1
[0.2.0]: https://github.com/AlexisSantin/espocrm-inline-edit/releases/tag/v0.2.0
[0.1.3]: https://github.com/AlexisSantin/espocrm-inline-edit/releases/tag/v0.1.3
[0.1.2]: https://github.com/AlexisSantin/espocrm-inline-edit/releases/tag/v0.1.2
