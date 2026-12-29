import db from "../db/pool.js";

export type Product = {
  id: number;
  name: string;
  description: string | null;
  img: string | null;
  price: string; // ليه string؟ فكّر: pg بيرجّع NUMERIC إزاي؟
  is_active: boolean;
  created_at: Date;
};
export async function getAllProducts() {
  const result =
    await db.query<Product>(`SELECT id, name, description, img, price, is_active, created_at
FROM products
WHERE is_active = true
ORDER BY id `);
  return result.rows;
}

export async function getProductById(id: number) {
  const result = await db.query<Product>(
    `SELECT  id, name, description, img, price, is_active, created_at
    FROM products WHERE id = $1 AND is_active = true`,
    [id],
  );
  return result.rows[0] ?? null;
}
