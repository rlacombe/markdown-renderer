(function () {
  // Skip if already rendered or not a markdown page
  if (document.querySelector('.md-rendered')) return;

  // Get raw text — Chrome wraps plain text files in <pre>
  const pre = document.querySelector('pre');
  const rawText = pre ? pre.innerText : document.body.innerText;

  if (!rawText || !rawText.trim()) return;

  // Configure marked options
  marked.setOptions({
    gfm: true,        // GitHub Flavored Markdown (tables, strikethrough, etc.)
    breaks: false,    // Require double newline for <br>
    pedantic: false,
  });

  // Render markdown to HTML
  const renderedHTML = marked.parse(rawText);

  // Build the full page
  document.documentElement.innerHTML = `
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${getTitle(rawText)}</title>
    </head>
    <body>
      <div class="md-rendered">
        <article class="markdown-body">
          ${renderedHTML}
        </article>
      </div>
    </body>
  `;

  // Highlight code blocks with basic styling (no extra lib needed)
  document.querySelectorAll('pre code').forEach((block) => {
    block.parentElement.classList.add('code-block');
  });
})();

// Extract a title from the first heading, or fall back to filename
function getTitle(text) {
  const match = text.match(/^#\s+(.+)/m);
  if (match) return match[1];
  const pathParts = window.location.pathname.split('/');
  return pathParts[pathParts.length - 1] || 'Markdown';
}
