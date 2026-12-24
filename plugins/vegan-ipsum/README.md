# Vegan Ipsum

A declarative [Winc](https://winc.si/) plugin that generates vegan-themed placeholder text and inserts it at the cursor.

## Features

- **Single Line:** Inserts a sentence of vegan ipsum at the cursor.
- **Paragraph:** Inserts a paragraph of vegan ipsum at the cursor.
- **Multiple Paragraphs:** Asks for a paragraph count from 2 to 10 and inserts that many paragraphs.

## Commands

| Command                                   | Description                                       |
| ----------------------------------------- | ------------------------------------------------- |
| `Vegan Ipsum: Insert a line`              | Inserts a single sentence of vegan ipsum.         |
| `Vegan Ipsum: Insert a paragraph`         | Inserts a single paragraph of vegan ipsum.        |
| `Vegan Ipsum: Insert multiple paragraphs` | Asks how many paragraphs to insert, from 2 to 10. |

The commands are also available under their full identifiers:

| Command ID                                     | Description                    |
| ---------------------------------------------- | ------------------------------ |
| `vijayhardaha.vegan-ipsum.line`                | Inserts a single line of text. |
| `vijayhardaha.vegan-ipsum.paragraph`           | Inserts a single paragraph.    |
| `vijayhardaha.vegan-ipsum.multiple-paragraphs` | Inserts multiple paragraphs.   |

The text is generated with the [vegan-ipsum](https://www.npmjs.com/package/vegan-ipsum) npm package. `scripts/generate.bundle.js` is built from `scripts/generate.js` so the plugin works without installed dependencies.

## Requirements

- Winc 0.3.978 or later
- [Node.js](https://nodejs.org/) 20 or later on the `PATH`, declared through `requires` in `plugin.json`

### Installing Node.js

- **macOS:** `brew install node`
- **Linux:** install Node.js from your distribution's package manager or a version manager such as nvm
- **Windows:** install from the Node.js download page or with `winget install OpenJS.NodeJS`

## Installation

Repository: [https://github.com/vijayhardaha/winc-vegan-ipsum](https://github.com/vijayhardaha/winc-vegan-ipsum)

### From a Git clone

```sh
git clone https://github.com/vijayhardaha/winc-vegan-ipsum.git
```

In Winc, open **Settings → Plugins** and choose **Add Plugin → Load Development Plugin**, then select the `plugins/vegan-ipsum` folder inside the clone. When prompted, approve the `node` process permission.

### From a Git URL

In Winc, open **Settings → Plugins** and choose **Add Plugin → Install from Git URL**, then enter:

```text
https://github.com/vijayhardaha/winc-vegan-ipsum
```

When Winc asks which plugin to install, choose **Vegan Ipsum**.

### From a ZIP archive

To create an installable archive instead, run:

```sh
winc plugin pack plugins/vegan-ipsum
```

Then install the generated ZIP with **Add Plugin → Choose ZIP Archive**.

## Shortcuts

After enabling the plugin, bind the commands under **Settings → Shortcuts** in the plugin section.

## Platforms

macOS, Linux and Windows

## Credits

This plugin is powered by the [vegan-ipsum npm package](https://www.npmjs.com/package/vegan-ipsum) word list.

## Ecosystem

Explore the rest of the Vegan Ipsum suite:

- **Website:** [veganipsum.vercel.app](https://veganipsum.vercel.app)
- **JSON API:** [View Docs](https://veganipsum.vercel.app/json-api)
- **Node CLI:** [View Docs](https://veganipsum.vercel.app/node-cli)
- **npm Package:** [View on npm](https://www.npmjs.com/package/vegan-ipsum)

## Support

- **Changelog:** [CHANGELOG.md](./CHANGELOG.md)
- **License:** [LICENSE](./LICENSE)

## Publishing

Keep this directory under `plugins/<directory>/` in the repository. The manifest declares the MIT license; the license text is in `LICENSE`.

Run `bun run build` before packing to rebuild `scripts/generate.bundle.js` from `scripts/generate.js` and the `vegan-ipsum` dependency.
