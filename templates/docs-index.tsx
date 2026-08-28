import type { PageProps } from '@carl.fyi/tinyjs'

const sections = [
  [
    'Start here',
    'Getting started',
    'Install TinyJS, create the required files, and run your first local site.',
    '/docs/getting-started',
  ],
  [
    'Project anatomy',
    'File conventions',
    'Learn the directory rules that define routes, navigation, configuration, and assets.',
    '/docs/file-conventions',
  ],
  [
    'Content model',
    'Content & routing',
    'Use structured YAML or JSON and predictable file-based URLs.',
    '/docs/content-and-routing',
  ],
  [
    'Presentation',
    'Templates & layouts',
    'Compose server-side TSX templates through a structurally nested layout tree.',
    '/docs/templates-and-layouts',
  ],
  [
    'Developer experience',
    'TypeScript',
    'Type site data, page data, HTML, SVG, accessibility attributes, and custom elements.',
    '/docs/typescript',
  ],
  ['Output', 'Rendering', 'Use one renderer for static builds and request-time server rendering.', '/docs/rendering'],
  [
    'Deployment',
    'Hosting on Vercel',
    'Build the site as static HTML and deploy the generated output with Git or the Vercel CLI.',
    '/docs/hosting-on-vercel',
  ],
  [
    'Reference',
    'API & CLI',
    'See the programmatic render contract, command syntax, and generated metadata.',
    '/docs/api',
  ],
  [
    'Safety',
    'Security & Markdown',
    'Understand escaping, rejected scripting surfaces, raw HTML, and safe Markdown.',
    '/docs/security-and-markdown',
  ],
  [
    'Under the hood',
    'Dependencies',
    'TinyJS uses two runtime packages and the Node standard library.',
    '/docs/dependencies',
  ],
  [
    'Complete site',
    'Example project',
    'Clone a standalone TinyJS site and inspect every convention working together.',
    '/docs/example-project',
  ],
]

export default function DocsIndexTemplate({}: PageProps) {
  return (
    <article class="docs-index">
      <header class="page-intro">
        <p class="eyebrow">TinyJS manual</p>
        <h1>Documentation</h1>
        <p class="standfirst">
          Everything you need to build, render, and ship a TinyJS site—from the first YAML file to the final HTML
          response.
        </p>
      </header>
      <div class="quickstart-panel">
        <div>
          <span>01</span>
          <p>Install the package</p>
          <code>npm install @carl.fyi/tinyjs</code>
        </div>
        <div>
          <span>02</span>
          <p>Start the server</p>
          <code>npx tinyjs serve</code>
        </div>
        <a href="/docs/getting-started">
          Full quickstart <span aria-hidden="true">→</span>
        </a>
      </div>
      <div class="docs-card-grid">
        {sections.map(([eyebrow, title, description, href], index) => (
          <a class="docs-card" href={href}>
            <span class="docs-card-count">{String(index + 1).padStart(2, '0')}</span>
            <p>{eyebrow}</p>
            <h2>{title}</h2>
            <span class="docs-card-description">{description}</span>
            <span class="docs-card-arrow" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </div>
    </article>
  )
}
