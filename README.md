# Markdown Renderer

A lightweight Chrome extension that renders `.md` and `.markdown` files with beautiful, GitHub-flavored formatting. View plain markdown files in your browser with tables, code blocks, blockquotes, and full styling support.

## Features

- 🎨 **GitHub-style rendering** — Beautiful, clean markdown styling that matches GitHub's look
- 🌓 **Dark mode support** — Automatically adapts to your system's color preference (light/dark)
- 📋 **Full markdown support** — Tables, strikethrough, code blocks, blockquotes, and more
- ⚡ **Lightweight** — No external dependencies beyond the marked.js library
- 🔒 **Privacy-focused** — Works entirely offline, no data collection
- 📁 **Works everywhere** — Local files (`file://`), HTTP, and HTTPS markdown files

## Installation

### From Chrome Web Store
[Coming soon] — This extension will be published to the Chrome Web Store.

### Manual Installation (Developer Mode)

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/yourusername/markdown-renderer.git
   ```

2. **Open Chrome Extensions**:
   - Go to `chrome://extensions/` in your browser
   - Enable **Developer mode** (toggle in top right)

3. **Load the extension**:
   - Click **Load unpacked**
   - Select the `md-extension` folder from this repository
   - The extension will appear in your extensions list

4. **Start using it**:
   - Open any `.md` or `.markdown` file in your browser
   - The extension will automatically render it with beautiful formatting

## How It Works

When you open a markdown file in your browser, the extension:

1. Detects the file is markdown (based on `.md` or `.markdown` extension)
2. Parses the raw markdown content using [marked.js](https://marked.js.org/)
3. Applies GitHub-flavored markdown (GFM) formatting
4. Renders it with beautiful, responsive styling
5. Automatically extracts the first `#` heading as the page title

## Supported Markdown Features

- **Headings** (h1–h6)
- **Text formatting** (bold, italic, strikethrough)
- **Lists** (ordered and unordered)
- **Code blocks** with syntax highlighting support
- **Inline code** with background styling
- **Tables** with GitHub styling
- **Blockquotes** with left border
- **Links and images**
- **Horizontal rules**

## Exclude List

The extension **does not** render markdown on these sites (they have their own markdown rendering):
- `github.com`
- `gitlab.com`
- `bitbucket.org`

## Browser Support

- **Chrome/Chromium** 90+
- **Edge** (based on Chromium)
- Any Chromium-based browser supporting Manifest V3

## License

MIT License — feel free to use, modify, and distribute this extension.

## Contributing

Found a bug or have a feature idea? Open an issue or submit a pull request!

## Version History

### v1.0 (Initial Release)
- Initial release with full markdown rendering support
- GitHub-style light and dark mode themes
- Support for local files and web-based markdown files
