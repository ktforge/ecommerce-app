import { useEffect, useState } from "react";
import { apiFetch } from "../api.js";
import ProductCard from "../components/ProductCard.jsx";
import "./ProductList.css";

function ProductList() {
  const [products, setProducts] = useState([]);
  // "loading", "error", or "done"
  const [status, setStatus] = useState("loading");
  // bumping this re-runs the effect, which is how Try again works
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // ignores a late answer if the user already left the page
    let ignore = false;

    apiFetch("/products")
      .then((data) => {
        if (ignore) return;
        setProducts(data);
        setStatus("done");
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const retry = () => {
    setStatus("loading");
    setAttempt((n) => n + 1);
  };

  if (status === "error") {
    return (
      <div className="product-list__error">
        <h2>Couldn't load products</h2>
        <p>Check your connection and try again.</p>
        <button type="button" className="button" onClick={retry}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <>
      <h1 className="product-list__title">Products</h1>
      <p className="product-list__count">
        {status === "loading" ? "Loading..." : `${products.length} products`}
      </p>

      <div className="product-list">
        {status === "loading"
          ? // 8 gray placeholder cards while the request is out
            Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="product-list__skeleton" />
            ))
          : products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    </>
  );
}

export default ProductList;
