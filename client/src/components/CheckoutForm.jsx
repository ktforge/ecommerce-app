import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { apiFetch } from "../api.js";
import { useCart } from "../context/cart.js";
import { formatPrice } from "../utils/format.js";

// lives inside <Elements>, which is what makes useStripe and useElements work
function CheckoutForm({ total }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { cart, setCart } = useCart();
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    // stripe.js is still loading
    if (!stripe || !elements) return;

    setPaying(true);
    setError("");

    // the card goes straight to stripe, it never touches our server
    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      // cards finish right here, no trip to another page
      redirect: "if_required",
    });

    if (stripeError) {
      // like "Your card was declined." the cart stays and no order is made
      setError(stripeError.message);
      setPaying(false);
      return;
    }

    try {
      // the server checks with stripe again before it makes the order
      const order = await apiFetch(`/cart/${cart.id}/checkout`, {
        method: "POST",
        body: JSON.stringify({ paymentIntentId: paymentIntent.id }),
      });
      navigate(`/orders/${order.id}`, { state: { justPaid: true } });
      // checkout emptied the cart on the server, so match it here
      setCart({ ...cart, items: [], total: 0 });
    } catch (err) {
      setError(err.message);
      setPaying(false);
    }
  };

  return (
    <form className="checkout__payment" onSubmit={handleSubmit}>
      <h2>Payment</h2>
      <PaymentElement />
      {error && <p className="checkout__error">{error}</p>}
      <p className="checkout__note">
        Test mode: use card 4242 4242 4242 4242, any future date, any CVC.
      </p>
      <button
        type="submit"
        className="button checkout__pay"
        disabled={!stripe || paying}
      >
        {paying ? "Paying..." : `Pay ${formatPrice(total)}`}
      </button>
    </form>
  );
}

export default CheckoutForm;
