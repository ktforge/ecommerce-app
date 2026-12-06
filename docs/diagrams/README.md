# Diagrams

How the full-stack app fits together, drawn before building it. Part One's diagrams (ERD, request flow, auth flow, checkout transaction) still apply to the server and live in ktforge/ecommerce-rest-api.

| File                    | Shows                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| 01-architecture         | The live setup (browser, one Render web service, Supabase, Stripe, GitHub) and the local setup while building |
| 02-erd-changes          | The database changes from Part One: new columns on users, orders, and products, plus the session table        |
| 03-github-login-flow    | Every step of logging in with GitHub, from the button click to the header showing the username                |
| 04-stripe-checkout-flow | Paying with Stripe, and how the server checks the payment before it creates the order                         |

## Why it's built this way

- One Render web service serves both the React pages and the API, so the browser sees a single address and the login cookie works without extra settings
- While building, React runs on port 5173 and Express on 3000, so Express turns on `cors` for the client's address and the client sends requests with `credentials: "include"`
- The card number goes straight from the browser to Stripe and never touches the server
- The server builds the payment amount from the cart in the database, not from a price the browser sends
- Sessions live in Postgres, so a Render restart doesn't log everyone out

## Colors

Accent #7C3AED, Accent light #EDE9FE, Background #F6F7F8, Surface #FFFFFF, Border #D0D4D9, Text #1C1C1C, Muted #6B7280, Error #DC2626, Success #16A34A
