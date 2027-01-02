import axios from "axios";
import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import ProductCard from "../components/ProductCard";
import type { Product } from "../types/product";
export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const data = await getProducts();
        if (!active) return;
        setProducts(data);
      } catch (error) {
        if (!active) return;
        if (axios.isAxiosError(error)) {
          const status = error.response?.status;
          const serverMessage =
            error.response?.data?.error?.message ?? "حدث خطأ من السيرفر";

          console.log(status, serverMessage);
          setError(serverMessage);
        } else {
          setError("حدث خطأ غير متوقع");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p>جاري التحميل...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="products-grid">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}
