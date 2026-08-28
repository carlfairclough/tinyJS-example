import type { PageProps } from '@carl.fyi/tinyjs'

export default function DefaultTemplate({ markdown, page }: PageProps) {
  return (
    <article class="prose-page">
      <header class="page-intro">
        <p class="eyebrow">Documentation</p>
        <h1>{page.title}</h1>
        {page.content ? <p class="standfirst">{page.content}</p> : null}
      </header>
      {page.markdown ? <div class="prose">{markdown(page.markdown)}</div> : null}
    </article>
  )
}
