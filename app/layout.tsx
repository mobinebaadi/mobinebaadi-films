import type { Metadata } from 'next'
import './globals.css'
import Cursor from '@/components/Cursor'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Mobinebaadi Films — Wedding Videographer & Photographer',
  description: 'Cinematic wedding films and photography. Based in Istanbul, available worldwide.',
  keywords: 'wedding videographer Istanbul, wedding photographer Turkey, cinematic wedding films, Mobin Ebadi',
  openGraph: {
    title: 'Mobinebaadi Films',
    description: 'Cinematic wedding films. Istanbul & worldwide.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Cursor />
        <Navbar />
        {children}
      </body>
    </html>
  )
}
