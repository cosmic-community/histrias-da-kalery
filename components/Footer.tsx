export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-story-card border-t border-venom-purple/20 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🕷️</span>
            <span className="text-story-muted">
              Histórias da Kalery © {currentYear}
            </span>
            <span className="text-2xl">👾</span>
          </div>
          
          <p className="text-story-muted text-sm text-center">
            Feito com ❤️ para crianças especiais como você!
          </p>
          
          <div className="flex items-center gap-4 text-2xl">
            <span className="hover:scale-125 transition-transform cursor-pointer">⭐</span>
            <span className="hover:scale-125 transition-transform cursor-pointer">🌟</span>
            <span className="hover:scale-125 transition-transform cursor-pointer">✨</span>
          </div>
        </div>
      </div>
    </footer>
  )
}