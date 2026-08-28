import type { PageProps } from '@carl.fyi/tinyjs'

export default function NotFoundTemplate({}: PageProps) {
  return (
    <article class="not-found">
      <p class="eyebrow">Error 404</p>
      <p class="not-found-code" aria-hidden="true">
        404
      </p>
      <h1>This route came up empty.</h1>
      <p>The file may have moved, or the path may not exist. The documentation is a good place to get your bearings.</p>
      <div class="hero-actions">
        <a class="button button-primary" href="/">
          Back home <span aria-hidden="true">→</span>
        </a>
        <a class="button button-secondary" href="/docs">
          Browse the docs
        </a>
      </div>
    </article>
  )
}
