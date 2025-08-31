// app/types/product.ts

export interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  description: string;
  price: string;

  // Optional extra fields
  features?: string[];

  nutrition?: {
    calories?: string;
    sugar?: string;
    protein?: string;
  };

  traceability?: {
    origin?: string;
    harvestDate?: string;
  };

  reviews?: {
    user: string;
    comment: string;
  }[];
}
