import { Link } from "react-router-dom";
import { formatPrice } from "../utils/format.js";
import "./ProductCard.css";

// one product in the grid, the whole card links to its details page
function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card">
      {/* width and height stop the grid from jumping while images load */}
      <img
        src={product.image_url}
        alt={product.name}
        width="800"
        height="600"
        className="product-card__image"
      />
      <h2 className="product-card__name">{product.name}</h2>
      <p className="product-card__description">{product.description}</p>
      <div className="product-card__footer">
        <span className="product-card__price">
          {formatPrice(product.price)}
        </span>
        <span className="button button--secondary">View</span>
      </div>
    </Link>
  );
}

export default ProductCard;
