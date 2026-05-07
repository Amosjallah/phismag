export type Category = "jewellery" | "decor" | "furniture";

export type ProductReview = {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  location?: string;
};

export type Product = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: Category;
  priceGHS: number;
  images: string[];
  materials: string[];
  dimensions: string;
  weight?: string;
  craftsmanship: string;
  isNewArrival: boolean;
  isBestSeller: boolean;
  popularity: number;
  stock: number;
  relatedSlugs: string[];
  reviews: ProductReview[];
};

export type Collection = {
  id: string;
  title: string;
  subtitle: string;
  season: string;
  image: string;
  accent: string;
};
