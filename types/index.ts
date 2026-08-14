export type ProductItem = {
  id: string | number;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: "food" | "coffe" | "non coffe";
  imageUrl?: string;
  isAvailable: boolean;
};
