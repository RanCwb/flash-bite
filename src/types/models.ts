export type Restaurant = {
  id: string;
  name: string;
  description?: string;
  isOpen: boolean;
};

export type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  isActive: boolean;
};
