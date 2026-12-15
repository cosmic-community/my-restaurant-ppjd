import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'

export const metadata: Metadata = {
  title: 'My Restaurant | Fine Dining Steakhouse',
  description: 'Explore our menu, find a location and reserve your table at My Restaurant.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const bucketSlug = (process.env.COSMIC_BUCKET_SLUG as string) || ''

  return (
    <html lang="en">
      <head>
        <link rel="agent" href="https://my-restaurant-ppjd.cosmic.site/agent.txt" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🥩</text></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://staging.cosmicinsights.dev/script.js" data-project="6b20d5daf55b0a6b48773015"></script>
      </head>
      <body className="min-h-screen bg-ink font-sans text-cream antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}