import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/auth.js";
import { useCart } from "../context/cart.js";
import { formatPrice } from "../utils/format.js";
import "./Cart.css";

function Cart() {
  const { user, checking } = useAuth();
  const { cart, updateItem, removeItem } = useCart();
  const [error, setError] = useState("");

  // shared by every + / - / Remove click so errors show the same way
  const run = async (action) => {
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err.message);
    }
  };

  if (checking) return null;

  // task 13 swaps this for an automatic redirect
  if (!user) {
    return (
      <div className="cart__empty">
        <h1>Your cart</h1>
        <p>
          <Link to="/login" state={{ from: "/cart" }}>
            Log in
          </Link>{" "}
          to see your cart.
        </p>
      </div>
    );
  }

  if (!cart) return <div className="cart__loading" />;

  if (cart.items.length === 0) {
    return (
      <div className="cart__empty">
        <h1>Your cart is empty</h1>
        <p>Find something you like first.</p>
        <Link to="/" className="button">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <h1>Your cart</h1>

      {error && <p className="cart__error">{error}</p>}

      <ul className="cart__items">
        {cart.items.map((item) => (
          <li key={item.product_id} className="cart__item">
            <img src={item.image_url} alt={item.name} width="96" height="72" />

            <div className="cart__name">
              <Link to={`/products/${item.product_id}`}>{item.name}</Link>
              <span>{formatPrice(item.price)} each</span>
            </div>

            <div className="quantity">
              {/* 1 is the lowest, use Remove to take it out completely */}
              <button
                type="button"
                aria-label={`One less ${item.name}`}
                onClick={() => run(() => updateItem(item.product_id, item.quantity - 1))}
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                aria-label={`One more ${item.name}`}
                onClick={() => run(() => updateItem(item.product_id, item.quantity + 1))}
                disabled={item.quantity >= item.stock}
              >
                +
              </button>
            </div>

            <div className="cart__line">
              <strong>{formatPrice(item.line_total)}</strong>
              <button
                type="button"
                className="cart__remove"
                onClick={() => run(() => removeItem(item.product_id))}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="cart__summary">
        <span>Subtotal</span>
        <strong>{formatPrice(cart.total)}</strong>
      </div>

      <Link to="/checkout" className="button cart__checkout">
        Go to checkout
      </Link>
      <Link to="/" className="cart__continue">
        Continue shopping
      </Link>
    </div>
  );
}

export default Cart;
