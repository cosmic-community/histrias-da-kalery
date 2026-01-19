export default function HeroSection() {
  return (
    <section className="hero-gradient py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Hero Icons */}
        <div className="flex justify-center items-center gap-6 mb-8">
          <span className="text-6xl md:text-8xl animate-float">🕷️</span>
          <span className="text-4xl md:text-6xl animate-pulse-slow">❤️</span>
          <span className="text-6xl md:text-8xl animate-float" style={{ animationDelay: '1s' }}>👾</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-6">
          Bem-vinda, Kalery!
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-story-text mb-4">
          O Homem-Aranha e o Venom estão aqui para te conhecer! 🌟
        </p>

        <p className="text-lg text-story-muted max-w-2xl mx-auto mb-8">
          Este é um portal mágico de histórias criadas especialmente para você.
          Aventuras incríveis com os super-heróis mais legais do universo!
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#historias"
            className="inline-flex items-center gap-2 bg-spiderman-red text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-spiderman-red/90 transition-colors"
          >
            <span>📖</span>
            <span>Ler Histórias</span>
          </a>
        </div>

        {/* Decorative Elements */}
        <div className="mt-12 flex justify-center items-center gap-2">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-spiderman-red" />
          <span className="text-2xl">🕸️</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-venom-purple" />
        </div>
      </div>
    </section>
  )
}