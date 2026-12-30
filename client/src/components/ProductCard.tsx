import type { Product } from "../types/product";
import "./ProductCard.css";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const imageSrc = product.img || "/images/placeholder-cinnabon.jpg";

  return (
    <div className="product-card">
      <img src={imageSrc} alt={product.name} className="product-image" />

      <div className="product-info">
        <div className="product-header">
          <h3 className="product-name">{product.name}</h3>
          <span className="product-price">
            {Number(product.price).toFixed(2)} EGP
          </span>
        </div>

        <p className="product-desc">
          {product.description || "لفة سينابون طازجة"}
        </p>

        <button
          type="button"
          className="product-btn"
          disabled={!product.is_active}
        >
          {product.is_active ? "أضف للسلة" : "غير متاح"}
        </button>
      </div>
    </div>
  );
}
