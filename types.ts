
export interface Movie {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  genre: string;
  rating: string;
  year: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  isOccupied: boolean;
  isSelected: boolean;
  price: number;
}
