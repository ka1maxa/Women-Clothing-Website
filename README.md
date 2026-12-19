# Modimal — Women Clothing Website

Angular project built from a Figma design (modimal women clothing store).

## Pages

1. **Auth** (`/auth`) — Log in and Register, form validation, session
2. **Shop All** (`/shop`) — hero banner, accordion filters (sort, size, color, collection, fabric), search, Load More
3. **Product Details** (`/product/:id`) — gallery, color and size selection, accordions, related products
4. **Wish List** (`/favourites`) — saved products (login required)
5. **Cart** (`/cart`) — quantities, totals and tax (login required)
6. **Checkout** (`/checkout`) — address and payment form, order saved (login required)

## Topics covered

- **Directives** — custom `appHighlight`, `appAutofocus` and structural `*appIfLoggedIn`; built-in `@if`, `@for`
- **Services** — `AuthService`, `ProductService`, `CartService`, `FavouritesService`, `OrderService`, `StorageService`
- **Routing and navigation** — lazy loaded routes, route params (`/product/:id`), route guard (`authGuard`) with return URL after login, page titles, separate minimal layout for cart and checkout
- **Forms and user-initiated data** — Reactive Forms with validators (login, register, product options, checkout); data created by the user (accounts, cart, favourites, orders) is saved in `localStorage`

## Data

No data is hard-coded in the templates. Products live in `src/app/core/data/products.seed.ts` and are copied to `localStorage` on first launch (the seed has a version number, so changes are picked up automatically). Users, cart, favourites and orders are stored in `localStorage` through `StorageService`, which is safe for server side rendering.

## Project structure

```
src/app
├─ core        models, services, guards, seed data
├─ shared      header, footer, product card, logo, directives
└─ pages       auth, shop, product-details, favourites, cart, checkout
```

## Run locally

```bash
npm install
ng serve
```

Open http://localhost:4200

To check the production build:

```bash
ng build
```