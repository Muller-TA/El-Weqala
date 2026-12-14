# ElWeqala

ElWeqala is an e-commerce front-end that I built with React, TypeScript and the DummyJSON API. I made it to practice how real frontend projects are organized, so I wrote every part by hand.

**Live demo:** _add the Vercel link here after deploying_

## What you can do

- Browse products with search, sorting and pagination. The state is stored in the URL, so you can share or bookmark any page.
- Open a product to see its images, price, stock and related products.
- Add items to the cart or the wishlist. Both are saved in the browser, so they are still there after a refresh.
- Log in and use the protected pages (checkout and account).
- Fill in the checkout and account forms, which are validated before they are submitted.
- See loading skeletons, error messages and empty states while data is loading or missing.
- Use the site on mobile, with a responsive layout and a mobile menu.

## Tech stack

- **React 19, TypeScript and Vite** for the app
- **React Router** for routing, including protected routes
- **TanStack Query and Axios** to fetch and cache server data
- **Zustand** (with the `persist` middleware) for the cart, wishlist and auth state
- **React Hook Form and Zod** for forms and validation
- **Tailwind CSS v4** for styling
- **DummyJSON** as the API

## Demo notes

This is a demo store, so a few things are simulated:

- **The data is fake.** Products and users come from [DummyJSON](https://dummyjson.com).
- **Login:** use the test account `emilys` / `emilyspass`.
- **Register is simulated.** DummyJSON does not save new users, so a new account cannot log in.
- **Checkout and the contact form are simulated.** They do not send any request, and no payment is made.
- **The cart and the wishlist are saved in your browser's localStorage**, not in an account. The cart is not cleared when you log out.

## Run it locally

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build   # type-check and build for production
npm run lint
```

## Project structure

```
src/
  pages/        one component per route
  features/     auth, cart, checkout, contact, products, wishlist
                (each feature has its own api, hooks, components, store, schemas and types)
  components/   shared layout components such as NavBar and Footer
  hook/         shared hooks
  lib/          the configured Axios instance
```

The data flow is simple. The functions in `api/` send the requests, the hooks in `hooks/` wrap them with TanStack Query, and the pages only use the results of those hooks.

## What I would improve next

- Add a category filter on the products page.
- Handle expired access tokens with the refresh token (right now a 401 is not handled).
- Split the code into smaller chunks to reduce the bundle size.
- Add tests for the cart logic.
