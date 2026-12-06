const Stripe = require("stripe");

// the secret key stays on the server, the browser only ever gets the publishable one
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

module.exports = stripe;
