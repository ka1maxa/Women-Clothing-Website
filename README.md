# Modimal — Women Clothing Website

Angular project built from a Figma design (modimal women clothing store).

## Pages

1. **Auth** (`/auth`) — Log in and Register with form validation
2. **Shop All** (`/shop`) — product grid, search and category filter
3. **Product Details** (`/product/:id`) — size, color and quantity form, add to bag
4. **Wish List** (`/favourites`) — saved products (login required)
5. **Shopping Bag + Checkout** (`/cart`, `/checkout`) — quantities, totals, address and payment form (login required)

## Topics covered

- **Directives** — custom `appHighlight`, `appAutofocus` and structural `*appIfLoggedIn`; built-in `@if`, `@for`
- **Services** — `AuthService`, `ProductService`, `CartService`, `FavouritesService`, `OrderService`, `StorageService`
- **Routing and navigation** — lazy loaded routes, route params, route guard (`authGuard`), return URL after login, page titles
- **Forms and user-initiated data** — Reactive Forms with validators (login, register, product options, checkout), data created by the user (accounts, cart, favourites, orders) is saved in `localStorage`

## Data

No data is hard-coded in the templates. Products live in `src/app/core/data/products.seed.ts` and are copied to `localStorage` on first launch. Users, cart, favourites and orders are stored in `localStorage` through `StorageService`.

## Run locally

```bash
npm install
ng serve
```

Open http://localhost:4200