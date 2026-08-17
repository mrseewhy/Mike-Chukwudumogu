import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'
import { NotFoundBlock, PublicLayout } from '#/components/site'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Mike Chukwudumogu & Co. | Estate Surveyors & Valuers',
      },
      {
        name: 'description',
        content:
          'Independent estate surveying, valuation and property advisory services in Lagos, Nigeria.',
      },
      {
        name: 'theme-color',
        content: '#641c2c',
      },
      {
        property: 'og:site_name',
        content: 'Mike Chukwudumogu & Co.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:title',
        content: 'Mike Chukwudumogu & Co. | Estate Surveyors & Valuers',
      },
      {
        property: 'og:description',
        content:
          'Independent estate surveying, valuation and property advisory services in Lagos, Nigeria.',
      },
      {
        name: 'twitter:card',
        content: 'summary',
      },
      {
        name: 'twitter:title',
        content: 'Mike Chukwudumogu & Co. | Estate Surveyors & Valuers',
      },
      {
        name: 'twitter:description',
        content:
          'Independent estate surveying, valuation and property advisory services in Lagos, Nigeria.',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        href: '/favicon.svg',
        type: 'image/svg+xml',
      },
      {
        rel: 'icon',
        href: '/favicon.svg',
        sizes: 'any',
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => <NotFoundBlock />,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <PublicLayout>{children}</PublicLayout>
        {import.meta.env.DEV ? (
          <TanStackDevtools
            config={{
              position: 'bottom-right',
            }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
              TanStackQueryDevtools,
            ]}
          />
        ) : null}
        <Scripts />
      </body>
    </html>
  )
}
