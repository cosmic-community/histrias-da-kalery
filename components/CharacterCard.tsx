interface CharacterCardProps {
  personagem: string
}

export default function CharacterCard({ personagem }: CharacterCardProps) {
  // Extract emoji from the beginning of the string
  const emojiMatch = personagem.match(/^[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u)
  const emoji = emojiMatch ? emojiMatch[0] : '⭐'
  const name = personagem.replace(/^[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]\s*/u, '').trim()

  return (
    <div className="bg-story-bg border border-venom-purple/30 rounded-xl px-4 py-3 flex items-center gap-3 hover:border-spiderman-red/50 transition-colors">
      <span className="text-2xl">{emoji}</span>
      <span className="text-story-text font-medium">{name}</span>
    </div>
  )
}