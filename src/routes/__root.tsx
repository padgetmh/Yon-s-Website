import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Navbar } from '@/components/Navbar'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Tampa Bay Charters — Private Boat Trips in Tampa, FL' },
      {
        name: 'description',
        content:
          'Book private boat trips in Tampa Bay, Florida. Sunset cruises, fishing charters, and relaxation day trips for 1–13 people. Easy online booking.',
      },
      { name: 'theme-color', content: '#020266' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Navbar />
        {children}
        <Scripts />
      </body>
    </html>
  )
}
