# Wireframes

Sketches of every page before building the React client. The data comes from the Part One API, and the product names and prices match the seed data.

| File                      | Shows                                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| 01-desktop-products       | Product list: header with cart count and Log out, product cards in a grid                         |
| 02-desktop-product-detail | Product details: image, price, stock, quantity, Add to cart, and the "Added to cart" message      |
| 03-desktop-auth           | Registration and login forms, including the GitHub button and a wrong password error              |
| 04-desktop-cart-checkout  | Cart with quantities and Remove, then checkout with the order summary and the Stripe payment form |
| 05-desktop-orders         | Order history list and a single order with its items, status, and the thank you message           |
| 06-states                 | Loading, products failed to load, empty cart, login required, card declined, and username taken   |
| 07-mobile                 | Mobile product list, the open menu, and checkout                                                  |
| 08-user-flow              | How people move between pages, where login is checked, and what happens when a payment fails      |
| 09-palette                | Colors, type sizes, buttons, status chips, and inputs                                             |

## Components

- `Layout`: `Header` on every page, then the current page
- `Header`: logo, Products and Orders links, cart icon with a count, username and Log out (or Log in and Sign up when logged out), menu button on mobile
- `ProductList` and `ProductCard`: the grid and each product card
- `ProductDetail`: one product with quantity and Add to cart
- `RegisterForm` and `LoginForm`, plus a `GitHubButton`
- `Cart` and `CartItem`: rows with quantity buttons and Remove
- `Checkout`: order summary plus Stripe's `PaymentElement`
- `OrderHistory` and `OrderDetail`
- `ProtectedRoute`: sends logged out users to `/login` and remembers where they were going
- `Skeleton`, `ErrorMessage`, and `EmptyState` for the in-between states

## Screen sizes

- Desktop (1024px and up): 4 products per row
- Tablet (640 to 1023px): 2 per row
- Mobile (under 640px): 1 per row, nav links move into the menu

## Colors

Accent #7C3AED, Accent light #EDE9FE, Background #F6F7F8, Surface #FFFFFF, Border #D0D4D9, Text #1C1C1C, Muted #6B7280, Error #DC2626, Success #16A34A
