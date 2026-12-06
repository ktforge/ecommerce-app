# KT Forge Store

A full-stack online store built with React, Express, PostgreSQL, and Stripe. You can sign up or log in with GitHub, browse products, build a cart, pay with a Stripe test card, and look back at your past orders. It's Part Two of the E-Commerce portfolio project from Codecademy's Full-Stack Engineer path: I took the REST API I built in Part One ([ecommerce-rest-api](https://github.com/ktforge/ecommerce-rest-api)) and put a React client on top of it.

Live site: https://kt-forge-store.onrender.com

It runs on Render's free plan, so if nobody has visited in a while, the first page load takes about a minute while the server wakes up.

Payments are in Stripe test mode, so no real money moves. To try checkout, use card `4242 4242 4242 4242` with any future date, any CVC, and any ZIP. Card `4000 0000 0000 0002` shows what a declined card looks like.

## What it does

- Sign up with a username, email, and password, and you're logged in right away
- Log in with that account or with GitHub
- Browse all 8 products, then open one to see its details and pick a quantity
- Add to cart from any product page, with a live count in the header
- Change quantities or remove items on the cart page, and stock limits are checked on the server too
- Pay on the checkout page with Stripe's card form
- See your order history and each order's items, with a thank you message right after paying
- Cart, checkout, and order pages need a login. If you're logged out, you get sent to the login page and brought back after

## How I built it

I planned before building anything. The `docs` folder has the plan, wireframes for every page (desktop, mobile, and the loading and error states), and diagrams for how the pieces connect, the database changes from Part One, the GitHub login flow, and the Stripe checkout flow.

Each feature got its own Git branch and was merged into `main` once it worked, following the order of Codecademy's tasks: React Router, registration, login, GitHub login, sessions, logout, products, product details, cart, checkout, protected pages, order history, and deploying.

## Built with

- React (Vite) and React Router, with React Context for the logged in user and the cart
- Node.js and Express 5
- PostgreSQL with node-postgres, hosted on Supabase for the live site
- Passport (local and GitHub strategies), express-session, and connect-pg-simple
- bcryptjs for password hashing
- Stripe PaymentIntents and Stripe Elements
- Swagger UI serving `openapi.yaml` at `/api-docs`
- Render for hosting

## How checkout works

1. The checkout page asks the server to start a payment. The server adds up the cart from the database, never from a price the browser sends, and creates a Stripe PaymentIntent.
2. Stripe's card form sends the card number straight to Stripe. It never touches my server.
3. When Stripe says the payment succeeded, the page asks the server to turn the cart into an order.
4. The server checks with Stripe itself that the payment really succeeded, belongs to that user's cart, and matches the cart total. Only then does it run the checkout transaction, which saves the order as paid, lowers stock, and empties the cart.

## Running it locally

You'll need Node.js 20 or newer, PostgreSQL, a Stripe account in test mode, and a GitHub OAuth app with the redirect URI `http://localhost:3000/api/auth/github/callback`.

```
git clone https://github.com/ktforge/ecommerce-app.git
cd ecommerce-app
npm install --prefix server
npm install --prefix client
cp server/.env.example server/.env
cp client/.env.example client/.env.local
```

Fill in `server/.env` with your PostgreSQL password, a `SESSION_SECRET`, your GitHub OAuth keys, and your Stripe secret key (`sk_test_...`). Put your Stripe publishable key (`pk_test_...`) in `client/.env.local`. You can make a session secret with:

```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Create the database and load the tables and products:

```
psql -U postgres -c "CREATE DATABASE ecommerce;"
psql -U postgres -d ecommerce -f server/db/schema.sql
psql -U postgres -d ecommerce -f server/db/seed.sql
```

Then run the API and the React app in two terminals:

```
cd server
npm run dev
```

```
cd client
npm run dev
```

Open http://localhost:5173 for the store and http://localhost:3000/api-docs for the API docs.

To run it the way Render does, build the client and start the server in production mode, then open http://localhost:3000:

```
npm run build
cd server
NODE_ENV=production npm start
```

## Project structure

```
client/src/pages/         one component per page (products, cart, checkout, orders, login...)
client/src/components/    header, layout, product card, checkout form, protected route
client/src/context/       logged in user and cart, shared with every page
client/src/api.js         fetch wrapper that sends the session cookie
client/public/images/     product pictures
server/index.js           app setup, sessions, routes, docs, and serving the React build
server/routes/            auth, products, users, cart, checkout, orders
server/config/            passport strategies and the stripe client
server/db/                connection, schema, seed data, and migrations
docs/                     plan, wireframes, and diagrams
```

## What I learned

In Part One, sessions lived in memory, so every server restart logged me out. Moving them into PostgreSQL with connect-pg-simple fixed that. I was surprised that the `session` table didn't show up when the server started. It only gets created the first time someone logs in.

GitHub accounts don't have a password, so `password_hash` had to allow empty values. That broke something I didn't expect: `bcrypt.compare` throws on an empty hash, so a GitHub user trying the password form would have crashed the server. One extra check in the login strategy stops that. GitHub usernames can also clash with ones made on the sign up form, so a clash gets the GitHub id added to the end instead of taking over the other account.

The login cookie only worked between React on port 5173 and Express on port 3000 once both sides agreed: `credentials: true` in the server's CORS settings and `credentials: "include"` on every fetch. On the live site, Express serves the React build itself, so the pages and the API share one address and that problem goes away.

I first put my Stripe publishable key on the server, and every payment failed. That's how I learned the difference: the `pk_test_` key is safe in the browser, and the `sk_test_` key stays on the server. Stripe's newer API also turned down the `payment_method_types` setting, since payment methods are now picked in the Stripe dashboard. I turned off everything but cards there, because bank payments can take days to clear and my checkout only creates an order once a payment has succeeded.

The server never trusts the browser saying "I paid." It looks the payment up with Stripe, checks the amount against the cart, and the `stripe_payment_id` column is `UNIQUE`, so the database itself refuses a second order from the same payment.

Refreshing on a page like `/cart` on the live site asks the server for a file that doesn't exist. Express sends `index.html` for anything that isn't an API route, and React Router shows the right page.

Render's free PostgreSQL databases expire after 30 days, which would break the live demo, so the database lives on Supabase instead. Render also installs with `NODE_ENV=production`, which skips devDependencies like Vite, so the build script installs the client with `--include=dev`.

Buttons don't use the page's font by default. My Log out button looked off until I added `font: inherit` to the shared button style.

## Future work

Product reviews and ratings, guest checkout, an admin panel for products and orders, order confirmation emails, refunds with Stripe webhooks, and saved payment methods.

Built by DeVante Bush
