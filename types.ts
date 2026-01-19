export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at?: string;
  modified_at?: string;
}

export interface Historia extends CosmicObject {
  type: 'historias';
  metadata: {
    titulo: string;
    personagens?: string;
    conteudo: string;
    ilustracao?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}

export interface CosmicSingleResponse<T> {
  object: T;
}

// Type guard for Historia
export function isHistoria(obj: CosmicObject): obj is Historia {
  return obj.type === 'historias';
}

// Helper to safely get historia content
export function getHistoriaContent(historia: Historia): string {
  return historia.metadata?.conteudo || 'Conteúdo não disponível';
}

// Helper to parse characters from string
export function parsePersonagens(personagens?: string): string[] {
  if (!personagens) return [];
  return personagens.split('\n').filter(p => p.trim() !== '');
}