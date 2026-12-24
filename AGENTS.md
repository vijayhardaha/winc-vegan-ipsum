# AGENTS.md

> **This file serves as the authoritative reference for AI agents working on the `winc-vegan-ipsum` codebase.**

## Project Overview

Declarative [Winc](https://winc.si/) plugin that generates vegan-themed placeholder text (ipsum) for design and development workflows.

## Tech Stack

- **Lang**: JavaScript (Node.js)
- **Framework**: Winc Plugin API (declarative v1 manifest)
- **Runtime**: Node.js 20+
- **Plugin folder**: `plugins/vegan-ipsum`

## Project Structure

```
plugins/vegan-ipsum/plugin.json                # Winc plugin manifest
plugins/vegan-ipsum/scripts/generate.js        # Source generator using vegan-ipsum
plugins/vegan-ipsum/scripts/generate.bundle.js # Bundled generator invoked by Winc
plugins/vegan-ipsum/README.md                  # Plugin documentation
plugins/vegan-ipsum/CHANGELOG.md               # Plugin changelog
plugins/vegan-ipsum/LICENSE                    # License
README.md                                      # Symlink to plugin README
CHANGELOG.md                                   # Symlink to plugin changelog
LICENSE                                        # Symlink to plugin license
package.json                                   # Repo metadata, dependency, and scripts
```

## Commands

```bash
bun install                                        # Install dependencies
bun run build                                      # Bundle generate.js into generate.bundle.js
winc plugin check plugins/vegan-ipsum              # Validate the plugin manifest
winc plugin pack plugins/vegan-ipsum               # Validate and pack into a ZIP
node plugins/vegan-ipsum/scripts/generate.bundle.js sentences 1  # Test the bundled generator
```

## Code Standards

### Naming Conventions

- Functions/variables: `camelCase`
- Files: `kebab-case`
- Constants: `SCREAMING_SNAKE_CASE`
- Plugin command IDs: lowercase letters, digits, `-` and `_`

### JavaScript Rules

- Generate text through the `vegan-ipsum` package; do not copy word lists into the plugin
- Run `bun run build` after editing `scripts/generate.js` so `scripts/generate.bundle.js` stays in sync
- Declare every external program the plugin starts under `permissions` and `requires`
- Avoid `any`; use `unknown` in JSDoc types when needed

### Required Pre-commit Checks

1. Run `bun run build`
2. Run `winc plugin check plugins/vegan-ipsum`
3. Test the bundled generator directly with `node`
4. Remove unused code and keep plugin files inside `plugins/vegan-ipsum`

## Testing

- Validate the manifest with `winc plugin check`
- Pack the plugin with `winc plugin pack`
- Exercise the bundled generator for each command (line, paragraph, multiple paragraphs)
- Optionally install the folder in Winc with **Settings → Plugins → Add Plugin → Load Development Plugin**

## Documentation

- Add JSDoc comments for exported functions and complex types
- Keep README, CHANGELOG, and LICENSE inside `plugins/vegan-ipsum`; root copies are symlinks
- Keep `plugins/vegan-ipsum/README.md` aligned with the plugin manifest
