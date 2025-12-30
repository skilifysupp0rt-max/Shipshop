export interface ProductVariant {
  id: string;
  title: string;
  prices: {
    amount: number;
    currency_code: string;
  }[];
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  thumbnail: string;
  description?: string;
  category: string;
  images: string[];
  colors: string[];
  variants: ProductVariant[];
}
