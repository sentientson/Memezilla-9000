
export interface Trend {
  topic: string;
  volume: string;
  category: string;
}

export interface Meme {
  id: string;
  topic: string;
  imageUrl: string;
  timestamp: number;
  prompt: string;
}

export enum AppView {
  TRENDS = 'TRENDS',
  COLLECTION = 'COLLECTION'
}
