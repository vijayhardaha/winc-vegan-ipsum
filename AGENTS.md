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
plugins/vegan-ipsum/plugin.json          # Winc plugin manifest
plugins/vegan-ipsum/scripts/generate.js  # Vegan ipsum text generator
plugins/vegan-ipsum/README.md            # Plugin documentation
plugins/vegan-ipsum/LICENSE              # License
README.md                                # Repository documentation
```

## Commands

```bash
winc plugin check plugins/vegan-ipsum              # Validate the plugin manifest
winc plugin pack plugins/vegan-ipsum               # Validate and pack into a ZIP
node plugins/vegan-ipsum/scripts/generate.js sentences 1  # Test the generator
```

## Code Standards

### Naming Conventions

- Functions/variables: `camelCase`
- Files: `kebab-case`
- Constants: `SCREAMING_SNAKE_CASE`
- Plugin command IDs: lowercase letters, digits, `-` and `_`

### JavaScript Rules

- Keep the generator dependency-free so it runs after installation without `node_modules`
- Declare every external program the plugin starts under `permissions` and `requires`
- Avoid `any`; use `unknown` in JSDoc types when needed

### Required Pre-commit Checks

1. Run `winc plugin check plugins/vegan-ipsum`
2. Test the generator directly with `node`
3. Remove unused code and keep plugin files inside `plugins/vegan-ipsum`

## Testing

- Validate the manifest with `winc plugin check`
- Pack the plugin with `winc plugin pack`
- Exercise the generator for each command (line, paragraph, multiple paragraphs)
- Optionally install the folder in Winc with **Settings → Plugins → Add Plugin → Load Development Plugin**

## Documentation

- Add JSDoc comments for exported functions and complex types
- Keep `plugins/vegan-ipsum/README.md` aligned with the plugin manifest
