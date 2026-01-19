import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-story-bg/80 backdrop-blur-lg border-b border-venom-purple/20">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="text-3xl group-hover:animate-web-swing">🕷️</span>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gradient">
                Histórias da Kalery
              </h1>
              <p className="text-xs text-story-muted hidden sm:block">
                Aventuras mágicas com super-heróis! ✨
              </p>
            </div>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link 
              href="/"
              className="text-story-muted hover:text-spiderman-red transition-colors font-medium"
            >
              📚 Histórias
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}