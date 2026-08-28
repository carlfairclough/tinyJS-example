import type { LayoutProps } from '@carl.fyi/tinyjs'

const sections = [
  ['Overview', '/docs'],
  ['Getting started', '/docs/getting-started'],
  ['File conventions', '/docs/file-conventions'],
  ['Content & routing', '/docs/content-and-routing'],
  ['Templates & layouts', '/docs/templates-and-layouts'],
  ['TypeScript', '/docs/typescript'],
  ['Rendering', '/docs/rendering'],
  ['Hosting on Vercel', '/docs/hosting-on-vercel'],
  ['API & CLI', '/docs/api'],
  ['Security & Markdown', '/docs/security-and-markdown'],
  ['Dependencies', '/docs/dependencies'],
  ['Example project', '/docs/example-project'],
]

export default function DocsLayout({ children, page }: LayoutProps) {
  return (
    <div class="docs-shell">
      <aside class="docs-sidebar">
        <p class="docs-label">TinyJS documentation</p>
        <nav aria-label="Documentation">
          <ol>
            {sections.map(([label, href], index) => (
              <li
                class={page.title === label || (label === 'Overview' && page.title === 'Documentation') ? 'active' : ''}
              >
                <a
                  href={href}
                  aria-current={
                    page.title === label || (label === 'Overview' && page.title === 'Documentation')
                      ? 'page'
                      : undefined
                  }
                >
                  <span>{String(index).padStart(2, '0')}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div class="docs-sidebar-note">
          <p>Package</p>
          <strong>@carl.fyi/tinyjs</strong>
          <span>Version 0.1.1</span>
        </div>
      </aside>
      <div class="docs-content">{children}</div>
    </div>
  )
}
