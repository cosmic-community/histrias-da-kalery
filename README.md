# 📚 Histórias da Kalery

![Histórias da Kalery](https://imgix.cosmicjs.com/ce3c76e0-f560-11f0-a2b1-0d8bb650e582-photo-1635805737707-575885ab0820-1768845656600.jpg?w=1200&h=300&fit=crop&auto=format,compress)

Um portal mágico de histórias infantis personalizadas onde super-heróis encontram crianças especiais! Construído com Next.js 16 e Cosmic CMS, esta aplicação apresenta histórias encantadoras do Homem-Aranha e Venom dando oi para a Kalery.

## ✨ Features

- 📖 **Histórias Interativas** - Narrativas completas com formatação rica em Markdown
- 🦸 **Personagens Destacados** - Cards especiais para cada personagem da história
- 🖼️ **Ilustrações Vibrantes** - Imagens otimizadas com imgix para carregamento rápido
- 📱 **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile
- 🌙 **Tema Escuro** - Interface elegante e confortável para leitura
- ⚡ **Performance Otimizada** - Construído com Next.js 16 e React 19
- 🎨 **Animações Suaves** - Transições e hover effects encantadores

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=696e70d9439a2d58af1dba09&clone_repository=696e7201439a2d58af1dba1e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Faça o homem aranha e o Venom dando oi pra uma criança chamada kalery"

### Code Generation Prompt

> "Based on the content model I created for 'Faça o homem aranha e o Venom dando oi pra uma criança chamada kalery', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS
- [react-markdown](https://github.com/remarkjs/react-markdown) - Markdown rendering

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with your bucket configured

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd historias-da-kalery
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Add your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📚 Cosmic SDK Examples

### Fetching Stories

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all stories
const { objects: stories } = await cosmic.objects
  .find({ type: 'historias' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Get a single story by slug
const { object: story } = await cosmic.objects
  .findOne({
    type: 'historias',
    slug: 'homem-aranha-e-venom-conhecem-a-kalery'
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## 🔗 Cosmic CMS Integration

This app uses the following content model:

**Histórias** (`historias`)
- `titulo` (text) - Story title
- `personagens` (textarea) - Character list
- `conteudo` (markdown) - Full story content
- `ilustracao` (file) - Story illustration

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Connect repository in Netlify
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy!

---

Built with ❤️ using [Cosmic](https://www.cosmicjs.com)

<!-- README_END -->