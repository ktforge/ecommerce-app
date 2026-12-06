import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { apiFetch } from "../api.js";
import { useAuth } from "../context/auth.js";
import { formatPrice } from "../utils/format.js";
import "./ProductDetail.css";

function ProductDetail() {
  // the :id part of /products/:id
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  // { type: "success" or "error", text } after clicking Add to cart
  const [message, setMessage] = useState(null);

  useEffect(() => {
    let ignore = false;
    apiFetch(`/products/${id}`)
      .then((data) => {
        if (!ignore) setProduct(data);
      })
      .catch((err) => {
        // a bad id comes back as "Product not found" from the api
        if (!ignore) setError(err.message);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  const handleAdd = async () => {
    // logged out: go log in first, and login sends them back here after
    if (!user) {
      navigate("/login", { state: { from: location.pathname } });
      return;
    }

    setAdding(true);
    setMessage(null);
    try {
      // makes the cart the first time, or hands back the one they already have
      const cart = await apiFetch("/cart", { method: "POST" });
      await apiFetch(`/cart/${cart.id}`, {
        method: "POST",
        body: JSON.stringify({ productId: product.id, quantity }),
      });
      setMessage({ type: "success", text: "Added to cart." });
    } catch (err) {
      // the api says "Not enough stock" if the cart would go over
      setMessage({ type: "error", text: err.message });
    } finally {
      setAdding(false);
    }
  };

  if (error) {
    return (
      <div className="product-detail__missing">
        <h1>{error}</h1>
        <Link to="/">Back to products</Link>
      </div>
    );
  }

  if (!product) {
    return <div className="product-detail__loading" />;
  }

  const soldOut = product.stock === 0;

  return (
    <>
      <Link to="/" className="product-detail__back">
        &lt; Back to products
      </Link>

      <div className="product-detail">
        <img
          src={product.image_url}
          alt={product.name}
          width="800"
          height="600"
          className="product-detail__image"
        />

        <div className="product-detail__info">
          {product.category && (
            <span className="product-detail__category">{product.category}</span>
          )}
          <h1>{product.name}</h1>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <p className="product-detail__description">{product.description}</p>
          <p className={soldOut ? "product-detail__out" : "product-detail__stock"}>
            {soldOut ? "Sold out" : `In stock: ${product.stock}`}
          </p>

          <div className="product-detail__buy">
            <div className="quantity">
              <button
                type="button"
                aria-label="One less"
                onClick={() => setQuantity((q) => q - 1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span>{quantity}</span>
              {/* can't pick more than what's on the shelf */}
              <button
                type="button"
                aria-label="One more"
                onClick={() => setQuantity((q) => q + 1)}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="button product-detail__add"
              onClick={handleAdd}
              disabled={adding || soldOut}
            >
              {adding ? "Adding..." : "Add to cart"}
            </button>
          </div>

          {message && (
            <p className={`product-detail__message product-detail__message--${message.type}`}>
              {message.text}{" "}
              {message.type === "success" && <Link to="/cart">View cart</Link>}
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default ProductDetail;
