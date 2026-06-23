import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'
import { getProfile } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'My Portfolio',
  description: 'A modern developer portfolio showcasing projects, skills, and experience.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string
  const profile = await getProfile()

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎨</text></svg>" />
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6a3a39705b2ac5cef3dfe8c6"></script>
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Header profileName={profile?.metadata?.name || profile?.title || 'My Portfolio'} />
        <main className="flex-1">{children}</main>
        <Footer profile={profile} />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}