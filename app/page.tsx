import Link from 'next/link'
import { getHistorias } from '@/lib/cosmic'
import StoryCard from '@/components/StoryCard'
import HeroSection from '@/components/HeroSection'

export const revalidate = 60 // Revalidate every 60 seconds

export default async function HomePage() {
  const historias = await getHistorias()

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Stories Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
            📚 Nossas Histórias
          </h2>
          <p className="text-lg text-story-muted max-w-2xl mx-auto">
            Aventuras incríveis com os super-heróis mais legais do universo!
          </p>
        </div>

        {historias.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-story-muted">
              🕸️ Nenhuma história encontrada ainda...
            </p>
            <p className="text-story-muted mt-2">
              Volte em breve para novas aventuras!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {historias.map((historia) => (
              <StoryCard key={historia.id} historia={historia} />
            ))}
          </div>
        )}
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-spiderman-red/10 to-venom-purple/10 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-story-text mb-4">
            🌟 Você é especial!
          </h3>
          <p className="text-lg text-story-muted mb-6">
            Assim como a Kalery, você também é uma criança incrível e super especial!
            Os super-heróis estão sempre torcendo por você! ⭐
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="text-4xl animate-float">🕷️</span>
            <span className="text-4xl animate-float" style={{ animationDelay: '0.5s' }}>❤️</span>
            <span className="text-4xl animate-float" style={{ animationDelay: '1s' }}>👾</span>
          </div>
        </div>
      </section>
    </div>
  )
}