export interface KnowledgePoint {
  id: string;
  question: string;
  answer: string;
  categoryId: string;
}

export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface AppState {
  categories: Category[];
  knowledgePoints: KnowledgePoint[];
}
