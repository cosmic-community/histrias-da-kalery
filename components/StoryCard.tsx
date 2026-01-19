import Link from 'next/link'
import { Historia, parsePersonagens } from '@/types'

interface StoryCardProps {
  historia: Historia
}

export default function StoryCard({ historia }: StoryCardProps) {
  const personagens = parsePersonagens(historia.metadata.personagens)
  const previewContent = historia.metadata.conteudo
    .replace(/[#*_~`]/g, '')
    .slice(0, 150)

  return (
    <Link 
      href={`/historias/${historia.slug}`}
      className="group block"
    >
      <article className="bg-story-card rounded-2xl overflow-hidden transition-all duration-300 hover:card-glow hover:-translate-y-2">
        {/* Image */}
        {historia.metadata.ilustracao ? (
          <div className="relative h-48 overflow-hidden">
            <img
              src={`${historia.metadata.ilustracao.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
              alt={historia.metadata.titulo}
              width={400}
              height={200}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-story-card via-transparent to-transparent" />
          </div>
        ) : (
          <div className="h-48 bg-gradient-to-br from-spiderman-red/20 to-venom-purple/20 flex items-center justify-center">
            <span className="text-6xl">📖</span>
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-story-text mb-2 group-hover:text-gradient transition-colors">
            {historia.metadata.titulo}
          </h3>

          {/* Characters Preview */}
          {personagens.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {personagens.slice(0, 3).map((personagem, index) => {
                const emoji = personagem.match(/[\u{1F300}-\u{1F9FF}]/u)?.[0] || '⭐'
                return (
                  <span 
                    key={index}
                    className="text-lg"
                    title={personagem}
                  >
                    {emoji}
                  </span>
                )
              })}
            </div>
          )}

          <p className="text-story-muted text-sm line-clamp-3">
            {previewContent}...
          </p>

          {/* Read More */}
          <div className="mt-4 flex items-center gap-2 text-spiderman-red font-medium group-hover:text-venom-purple transition-colors">
            <span>Ler história</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </article>
    </Link>
  )
}