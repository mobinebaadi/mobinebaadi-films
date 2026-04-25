import { weddings } from '@/lib/weddings'
import { notFound } from 'next/navigation'
import WeddingPageClient from './WeddingPageClient'

export async function generateStaticParams() {
  return weddings.map(w => ({ slug: w.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const wedding = weddings.find(w => w.slug === params.slug)
  if (!wedding) return {}
  return {
    title: `${wedding.couple} — Mobinebaadi Films`,
    description: wedding.description,
  }
}

export default function WeddingPage({ params }: { params: { slug: string } }) {
  const wedding = weddings.find(w => w.slug === params.slug)
  if (!wedding) notFound()

  const currentIndex = weddings.findIndex(w => w.slug === params.slug)
  const next = weddings[(currentIndex + 1) % weddings.length]
  const prev = weddings[(currentIndex - 1 + weddings.length) % weddings.length]

  return <WeddingPageClient wedding={wedding} next={next} prev={prev} />
}
