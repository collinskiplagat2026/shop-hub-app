# ShopHub — grocery storefront demo

## Public and signed-in experience
- `index.html` is a public, portfolio-style introduction to ShopHub.
- Visitors can read about the store, browse the public overview and choose to sign in or create an account.
- Successful sign-in or sign-up redirects to `shop.html`, the main grocery shopping page.
- Signed-in navigation includes the store, products, categories, deals, orders and sign out.
- Store, product, category, deal, cart and order pages require a signed-in demo session.

## Run on Windows
1. Extract this folder.
2. Open PowerShell in this folder.
3. Run `python -m http.server 8000`.
4. Visit `http://localhost:8000`.

## Demo login
Email: `demo@shophub.local`
Password: `shop1234`

Or create an account on the sign-up page. Demo accounts, session state, cart and orders are stored in browser localStorage.

## Important security note
This is a front-end prototype, not production authentication. Account passwords are stored in browser localStorage and are not secure. Do not use real passwords or personal information. For a real grocery business, connect a backend with secure password hashing, database sessions, server-side authorization, inventory, delivery and a payment provider.
