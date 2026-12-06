const express = require("express");
const db = require("../db");
const stripe = require("../config/stripe");

const router = express.Router();

// POST /checkout/create-payment-intent: starts a stripe payment for what's in the cart
router.post("/create-payment-intent", async (req, res) => {
  const { rows: carts } = await db.query(
    "SELECT id FROM carts WHERE user_id = $1",
    [req.user.id],
  );
  if (carts.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }
  const cartId = carts[0].id;

  // the total comes from the database, never from a price the browser sends
  const { rows } = await db.query(
    `SELECT COALESCE(SUM(p.price * ci.quantity), 0) AS total
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = $1`,
    [cartId],
  );
  const total = rows[0].total;
  if (total === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  // which payment methods show up (cards, Link, and so on) is set in the stripe dashboard
  const paymentIntent = await stripe.paymentIntents.create({
    // stripe counts in cents, so $115.97 becomes 11597
    amount: Math.round(total * 100),
    currency: "usd",
    // lets checkout confirm this payment belongs to this user's cart
    metadata: { cartId: String(cartId), userId: String(req.user.id) },
  });

  res.json({ clientSecret: paymentIntent.client_secret, total });
});

module.exports = router;
