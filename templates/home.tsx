import type { PageProps } from '@carl.fyi/tinyjs'

export default function HomeTemplate({}: PageProps) {
  return (
    <article class="home-page">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">A file-first publishing compiler</p>
          <h1>
            A tiny, file-based CMS
            <br />
            <span>for a simpler web.</span>
          </h1>
          <p class="hero-lede">
            A tiny, database-free publishing compiler. Write content in YAML or JSON, shape it with TSX, and ship plain
            server-rendered HTML.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="/docs/getting-started">
              Get started <span aria-hidden="true">→</span>
            </a>
            <a class="button button-secondary" href="https://github.com/carlfairclough/tinyjs-example">
              View example repo
            </a>
          </div>
          <div class="install-line" aria-label="Installation command">
            <span class="prompt" aria-hidden="true">
              $
            </span>
            <code>npm install @carl.fyi/tinyjs</code>
          </div>
          <p class="requirement">Requires Node.js 22 or newer.</p>
        </div>

        <div class="hero-code" aria-label="TinyJS project example">
          <div class="code-window-bar">
            <span>pages/page.yaml</span>
            <span class="code-badge">YAML</span>
          </div>
          <pre>
            <code>
              <span class="code-key">template:</span> home{`\n`}
              <span class="code-key">title:</span> A small site{`\n`}
              <span class="code-key">content:</span> Files in. HTML out.{`\n`}
              <span class="code-key">markdown:</span> |{`\n`} Write <span class="code-string">**safe Markdown**</span>.
              {`\n`} Keep your content portable.
            </code>
          </pre>
          <div class="code-result">
            <span>200 OK</span>
            <code>/ → dist/index.html</code>
          </div>
        </div>
      </section>

      <section class="principles-section">
        <div class="section-heading">
          <p class="eyebrow">A deliberately small system</p>
          <h2>
            Everything you need.
            <br />
            Nothing between you and the HTML.
          </h2>
        </div>
        <div class="feature-grid">
          <article class="feature-card feature-card-large">
            <span class="feature-number">01</span>
            <h3>Content stays portable</h3>
            <p>Pages are complete YAML or JSON documents. No database, proprietary editor, or frontmatter format.</p>
            <div class="mini-tree" aria-label="Example file tree">
              <code>site.yaml</code>
              <code>pages/</code>
              <code class="indent">01_about/</code>
              <code class="indent-more">page.yaml</code>
              <code>templates/</code>
            </div>
          </article>
          <article class="feature-card">
            <span class="feature-number">02</span>
            <h3>TSX, minus the browser</h3>
            <p>
              Use typed TSX as a server-side template language—without React, hydration, a virtual DOM, or client
              JavaScript.
            </p>
          </article>
          <article class="feature-card">
            <span class="feature-number">03</span>
            <h3>One renderer</h3>
            <p>
              Build static files or serve on demand. Both adapters call the same render function and return the same
              HTML.
            </p>
          </article>
        </div>
      </section>

      <section class="workflow-section">
        <div class="section-heading compact">
          <p class="eyebrow">From zero to site</p>
          <h2>A three-command workflow.</h2>
        </div>
        <ol class="workflow-list">
          <li>
            <span>01</span>
            <div>
              <h3>Install</h3>
              <code>npm install @carl.fyi/tinyjs</code>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Preview</h3>
              <code>npx tinyjs serve</code>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Build</h3>
              <code>npx tinyjs build</code>
            </div>
          </li>
        </ol>
        <div class="workflow-actions">
          <a class="text-link" href="/docs/getting-started">
            Read the installation guide <span aria-hidden="true">→</span>
          </a>
          <a class="text-link" href="https://github.com/carlfairclough/tinyjs-example">
            Clone the complete example
          </a>
        </div>
      </section>

      <section class="closing-cta">
        <p class="eyebrow">Small is a feature</p>
        <h2>
          Own every file.
          <br />
          Understand every layer.
        </h2>
        <p>
          TinyJS keeps publishing close to the web platform: structured content, server-side templates, and ordinary
          HTML.
        </p>
        <a class="button button-light" href="/docs">
          Explore the documentation <span aria-hidden="true">→</span>
        </a>
      </section>
    </article>
  )
}
