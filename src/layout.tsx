import type { FC } from 'hono/jsx'
import { Header } from './components/header'
import { Main } from './components/main'
import { Footer } from './components/footer'

export const Layout: FC = () => (
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>AgentClinic</title>
      <link rel="stylesheet" href="/styles.css" />
    </head>
    <body>
      <Header />
      <Main />
      <Footer />
    </body>
  </html>
)
