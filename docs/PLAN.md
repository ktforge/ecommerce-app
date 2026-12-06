# E-Commerce App: Project Plan

## What it is

A full online store called KT Forge Store. People can sign up or log in with GitHub, browse products, add them to a cart, pay with Stripe, and look back at their past orders. It's Part Two of Codecademy's E-Commerce portfolio project: a React client built on top of the REST API from Part One (ktforge/ecommerce-rest-api).

## Built with

- Client: React (Vite), React Router, React Context for the logged in user and the cart
- Server: Node.js, Express 5, Passport (local and GitHub strategies), express-session, bcryptjs
- Database: PostgreSQL (local while building, Supabase for the live site)
- Sessions stored in Postgres with connect-pg-simple
- Payments: Stripe in test mode, with Stripe Elements on the checkout page
- Hosting: Render (one web service that runs Express and serves the built React app)
- Git and GitHub, VS Code, Bash terminal

Vite replaces create-react-app, which the task mentions but is deprecated.

## Folder layout

```
ecommerce-app/
  client/   React app (Vite)
  server/   Express API, copied from ecommerce-rest-api
  docs/     plan, wireframes, diagrams
```

Part One stays as its own repo and keeps its spot under Back-End Projects. This repo goes under Full-Stack.

## Features (required)

1. Register with a username, email, and password, then get logged in right away
2. Log in with a username and password, or with GitHub
3. Log out from any page
4. Browse products with a name, description, price, and image
5. Open a product details page and add it to the cart
6. View the cart, change quantities, and remove items
7. Check out with Stripe (test cards only)
8. View order history and a single order with its items and status
9. Cart, checkout, and order pages need a login: logged out users get sent to the login page
10. Live on Render

## Changes to the Part One API

- Move every API route under `/api` (for example `/api/products`), so they don't clash with React page routes like `/products`
- Registration logs the new user in with `req.login`
- New `GET /api/auth/me` so the client can check who is logged in when the page loads
- GitHub login: `GET /api/auth/github` and `GET /api/auth/github/callback` with passport-github2
- `users`: `password_hash` can be empty for GitHub users, plus a new `github_id` column
- `products`: new `image_url` column
- `orders`: new `stripe_payment_id` column, and status becomes `paid` after a successful payment
- New `POST /api/checkout/create-payment-intent` that builds the Stripe payment from the cart total on the server, never from a price the browser sends
- Checkout only creates the order after the server confirms with Stripe that the payment went through
- `cors` set to allow the client's address while developing
- Sessions saved in Postgres instead of memory, so a server restart doesn't log everyone out

## Pages

| Path            | Page                 | Login needed                        |
| --------------- | -------------------- | ----------------------------------- |
| `/`             | Product list         | No                                  |
| `/products/:id` | Product details      | No (Add to cart asks you to log in) |
| `/register`     | Registration         | No                                  |
| `/login`        | Login                | No                                  |
| `/cart`         | Cart                 | Yes                                 |
| `/checkout`     | Checkout with Stripe | Yes                                 |
| `/orders`       | Order history        | Yes                                 |
| `/orders/:id`   | Order details        | Yes                                 |

## Build order

1. Plan, wireframes, and diagrams
2. Set up the project: copy the API into `server`, create the Vite app in `client`, Git and `.gitignore`
3. React Router with a shared layout and header
4. Registration page
5. Login page
6. GitHub login
7. Sessions stored in Postgres, plus `GET /api/auth/me`
8. Logout
9. Product list page
10. Product details page
11. Cart
12. Checkout with Stripe
13. Protected pages and the 401 redirect
14. Order history
15. Deploy to Render with the Supabase database

Each feature gets its own Git branch and is merged into `main` once it works, same as Part One.

## Milestones

| Milestone         | Tasks     |
| ----------------- | --------- |
| Setup             | 1 to 3    |
| Accounts          | 4 to 8    |
| Shopping          | 9 to 11   |
| Paying            | 12 and 13 |
| Orders and launch | 14 and 15 |

Rule: if it isn't on the feature list, it goes under Out of scope.

## Out of scope (future work)

Product reviews and ratings, guest checkout, an admin panel, order emails, refunds and Stripe webhooks, saved payment methods, search, and dark mode.
