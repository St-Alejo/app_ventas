export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  badge?: string;
  badgeColor?: string;
  stars: number;
  price: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  avatar: string;
  avatarColor: string;
  stars: number;
  text: string;
  product: string;
}

export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  caption: string;
  tall: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
  color: string;
  iconBg: string;
  iconColor: string;
  lineColor: string;
}
