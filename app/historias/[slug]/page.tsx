// app/historias/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { getHistoriaBySlug, getHistorias } from '@/lib/cosmic'
import { parsePersonagens } from '@/types'
import CharacterCard from '@/components/CharacterCard'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const historias = await getHistorias()
  return historias.map((historia) => ({
    slug: historia.slug,
  }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const historia = await getHistoriaBySlug(slug)
  
  if (!historia) {
    return {
      title: 'História não encontrada',
    }
  }

  return {
    title: `${historia.metadata.titulo} - Histórias da Kalery`,
    description: `Leia a história: ${historia.metadata.titulo}`,
  }
}

export default async function HistoriaPage({ params }: PageProps) {
  const { slug } = await params
  const historia = await getHistoriaBySlug(slug)

  if (!historia) {
    notFound()
  }

  const personagens = parsePersonagens(historia.metadata.personagens)

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-story-muted hover:text-spiderman-red transition-colors mb-8"
        >
          <span>←</span>
          <span>Voltar para as histórias</span>
        </Link>

        {/* Hero Image */}
        {historia.metadata.ilustracao && (
          <div className="relative rounded-2xl overflow-hidden mb-8 card-glow">
            <img
              src={`${historia.metadata.ilustracao.imgix_url}?w=1600&h=600&fit=crop&auto=format,compress`}
              alt={historia.metadata.titulo}
              width={800}
              height={300}
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-story-bg via-transparent to-transparent" />
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-gradient mb-6 text-center">
          {historia.metadata.titulo}
        </h1>

        {/* Characters */}
        {personagens.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold text-story-text mb-4 text-center">
              🦸 Personagens desta história
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {personagens.map((personagem, index) => (
                <CharacterCard key={index} personagem={personagem} />
              ))}
            </div>
          </div>
        )}

        {/* Story Content */}
        <article className="bg-story-card rounded-2xl p-6 md:p-10 card-glow">
          <div className="story-content">
            <ReactMarkdown>
              {historia.metadata.conteudo}
            </ReactMarkdown>
          </div>
        </article>

        {/* Share Section */}
        <div className="mt-12 text-center">
          <p className="text-story-muted mb-4">
            Gostou da história? Compartilhe com seus amigos! 🌟
          </p>
          <div className="flex justify-center gap-4 text-4xl">
            <span className="animate-pulse-slow">🕷️</span>
            <span className="animate-pulse-slow" style={{ animationDelay: '0.3s' }}>❤️</span>
            <span className="animate-pulse-slow" style={{ animationDelay: '0.6s' }}>👾</span>
          </div>
        </div>

        {/* Back to Stories */}
        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-spiderman-red to-venom-purple text-white px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-opacity"
          >
            <span>📚</span>
            <span>Ver mais histórias</span>
          </Link>
        </div>
      </div>
    </div>
  )
}