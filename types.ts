export enum Category {
  MACHINES = 'Станки',
  TOOLING = 'Оснастка',
  INSTRUMENTS = 'Режущий инструмент',
  CONSUMABLES = 'Расходные материалы',
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  priceRange: string;
  image: string;
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
