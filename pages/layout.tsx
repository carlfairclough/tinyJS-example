import { raw, type LayoutProps } from '@carl.fyi/tinyjs'

function serializeForScript(value: string) {
  return JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e').replaceAll('&', '\\u0026')
}

function createPostHogSnippet() {
  const projectToken = process.env.POSTHOG_PROJECT_TOKEN?.trim()
  const configuredHost = process.env.POSTHOG_HOST?.trim()

  if (!projectToken && !configuredHost) return null

  if (!projectToken || !configuredHost) {
    console.warn('PostHog disabled: POSTHOG_PROJECT_TOKEN and POSTHOG_HOST must both be configured.')
    return null
  }

  let apiHost: string

  try {
    const url = new URL(configuredHost)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new TypeError('Unsupported protocol')
    apiHost = url.href.replace(/\/$/, '')
  } catch {
    console.warn('PostHog disabled: POSTHOG_HOST must be a valid HTTP or HTTPS URL.')
    return null
  }

  return raw(
    `!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);posthog.init(${serializeForScript(projectToken)},{api_host:${serializeForScript(apiHost)},defaults:"2026-05-30"});`,
  )
}

const posthogSnippet = createPostHogSnippet()

export default function SiteLayout({ asset, bodyClass, children, navigation, page, site }: LayoutProps) {
  const title = page.title ? (page.title.includes(site.name) ? page.title : `${page.title} · ${site.name}`) : site.name
  const description = page.description ?? site.description
  const socialImage = 'https://raw.githubusercontent.com/carlfairclough/tinyjs-example/main/public/og.png'

  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta name="theme-color" content="#ffffff" />
        <meta name="og:type" content="website" />
        <meta name="og:title" content={title} />
        <meta name="og:description" content={description} />
        <meta name="og:image" content={socialImage} />
        <meta name="og:image:alt" content="TinyJS — Publish from files. Keep the web simple." />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={socialImage} />
        <meta name="twitter:image:alt" content="TinyJS — Publish from files. Keep the web simple." />
        <title>{title}</title>
        <link href={asset('favicon.ico')} rel="icon" type="image/x-icon" />
        <link
          href={asset('fonts/geist-sans.woff2')}
          rel="preload"
          as="font"
          type="font/woff2"
          crossorigin="anonymous"
        />
        <link href={asset('style.css')} rel="stylesheet" />
        {posthogSnippet ? <script>{posthogSnippet}</script> : null}
      </head>
      <body class={bodyClass}>
        <a class="skip-link" href="#main-content">
          Skip to content
        </a>
        <header class="site-header">
          <div class="header-inner">
            <a class="site-name" href={`${site.basePath}/`} aria-label="TinyJS home">
              {site.name}
            </a>
            <nav class="site-nav" aria-label="Main navigation">
              <ul class="main-nav">
                {navigation.main.map((item) => (
                  <li class={`main-nav-item main-nav-item-${item.path.slice(1)}`}>
                    <a href={item.href}>
                      <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                      </svg>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href="https://www.npmjs.com/package/@carl.fyi/tinyjs">
                    <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path d="m21 8-9-5-9 5 9 5 9-5Z" />
                      <path d="m3 8 9 5 9-5" />
                      <path d="M3 8v8l9 5 9-5V8" />
                    </svg>
                    <span>npm</span>
                  </a>
                </li>
                <li>
                  <a class="nav-repo" href="https://github.com/carlfairclough/tinyjs-example">
                    <svg class="nav-icon nav-icon-github" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.89 1.57 2.34 1.11 2.91.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.96a9.3 9.3 0 0 1 2.5.35c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.95.68 1.92 0 1.39-.01 2.51-.01 2.86 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                    </svg>
                    <span>Example repo</span>
                  </a>
                </li>
                <li>
                  <a href="https://carl.fyi">
                    <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path d="M15 3h6v6" />
                      <path d="m10 14 11-11" />
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    </svg>
                    <span>carl.fyi</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        <main id="main-content">{children}</main>
        <footer class="site-footer">
          <div class="footer-brand">
            <a class="site-name" href={`${site.basePath}/`}>
              {site.name}
            </a>
            <p>A small publishing compiler for people who like to understand their stack.</p>
          </div>
          <div class="footer-links">
            <div>
              <h2>Learn</h2>
              <a href="/docs/getting-started">Get started</a>
              <a href="/docs/file-conventions">File conventions</a>
              <a href="/docs/hosting-on-vercel">Hosting on Vercel</a>
              <a href="/docs/api">API reference</a>
            </div>
            <div>
              <h2>Project</h2>
              <a href="https://github.com/carlfairclough/tinyjs-example">Example repository</a>
              <a href="https://www.npmjs.com/package/@carl.fyi/tinyjs">npm package</a>
              <a href="https://github.com/carlfairclough/tinyjs">Source code</a>
            </div>
          </div>
          <p class="footer-note">
            {site.footer} Built by <a href="https://carl.fyi/">Carl Fairclough</a>, based on tinyCMS (also by Carl).
          </p>
        </footer>
      </body>
    </html>
  )
}
