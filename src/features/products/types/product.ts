export type ProductVariant = {
  id: string;
  label: string;
  value: string;
  available: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Store prices in the smallest currency unit (for TND, millimes) to avoid float rounding. */
  price: number;
  currency: "TND";
  images: string[];
  variants?: ProductVariant[];
  inStock: boolean;
};
