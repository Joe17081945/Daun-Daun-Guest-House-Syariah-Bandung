export interface Room {
  id: string;
  name: string;
  description: string;
  pricePerNight: number;
  capacity: number;
  bedType: string;
  size: string;
  image: string;
  amenities: string[];
  popular?: boolean;
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  roomType?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
