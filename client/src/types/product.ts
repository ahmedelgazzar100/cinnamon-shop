export type Product = {
  id: number;
  name: string;
  description: string | null;
  img: string | null;
  price: string; // ليه string؟ فكّر: pg بيرجّع NUMERIC إزاي؟
  is_active: boolean;
  created_at: string;
};
