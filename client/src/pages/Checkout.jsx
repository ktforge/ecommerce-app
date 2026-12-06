import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { apiFetch } from "../api.js";
import { useAuth } from "../context/auth.js";
import { useCart } from "../context/cart.js";
import { formatPrice } from "../utils/format.js";
import CheckoutForm from "../components/CheckoutForm.jsx";
import "./Checkout.css";

// outside the component so stripe only loads once, not on every render
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

// makes stripe's card form match the store's colors and font
const appearance = {
  theme: "stripe",
  variables: {
    colorPrimary: "#7c3aed",
    colorDanger: "#dc2626",
    fontFamily: "Inter, system-ui, sans-serif",
    borderRadius: "8px",
  },
};

function Checkout() {
  const { user, checking } = useAuth();
  const { cart } = useCart();
  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState("");

  const total = cart?.total ?? 0;

  // new payment whenever the total changes, so stripe always charges what's in the cart
  useEffect(() => {
    if (!user || total === 0) return;
    let ignore = false;
    apiFetch("/checkout/create-payment-intent", { method: "POST" })
      .then((data) => {
        if (!ignore) setClientSecret(data.clientSecret);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });
    return () => {
      ignore = true;
    };
  }, [user, total]);

  if (checking) return null;

  // task 13 swaps this for an automatic redirect
  if (!user) {
    return (
      <div className="checkout__empty">
        <h1>Checkout</h1>
        <p>
          <Link to="/login" state={{ from: "/checkout" }}>
            Log in
          </Link>{" "}
          to check out.
        </p>
      </div>
    );
  }

  if (!cart) return <div className="checkout__loading" />;

  if (cart.items.length === 0) {
    return (
      <div className="checkout__empty">
        <h1>Your cart is empty</h1>
        <Link to="/" className="button">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <section className="checkout__summary">
        <h2>Order summary</h2>
        <ul>
          {cart.items.map((item) => (
            <li key={item.product_id}>
              <span>
                {item.name} x{item.quantity}
              </span>
              <span>{formatPrice(item.line_total)}</span>
            </li>
          ))}
        </ul>
        <div className="checkout__total">
          <span>Total</span>
          <strong>{formatPrice(cart.total)}</strong>
        </div>
      </section>

      {error && <p className="checkout__error">{error}</p>}

      {/* stripe's form can't show until the server hands back a client secret */}
      {clientSecret ? (
        <Elements
          key={clientSecret}
          stripe={stripePromise}
          options={{ clientSecret, appearance }}
        >
          <CheckoutForm total={cart.total} />
        </Elements>
      ) : (
        !error && <div className="checkout__loading" />
      )}

      <Link to="/cart" className="checkout__back">
        &lt; Back to cart
      </Link>
    </div>
  );
}

export default Checkout;
