# Product Explorer (React)

Mini e-commerce app built with React, React Router, Context API + useReducer, and the DummyJSON API.

## Features
- Product list with loading and error states
- Debounced search (500ms, custom `useDebounce` hook) + category filter
- Product detail page at `/product/:id`
- Cart (Context + useReducer): add, remove, update quantity; navbar shows item count
- Cart saved in `localStorage` (survives refresh)

## Setup
```bash
npm install
npm run dev      # open http://localhost:5173
npm run build    # production build
```

## Folder structure
```
src/
  components/  Navbar, ProductCard, SearchFilter, Loader, ErrorMessage
  context/     CartContext.jsx
  hooks/       useDebounce.js
  pages/       Home, ProductDetail, Cart
```

## Screenshots
_Add screenshots of Home, Detail and Cart pages here._

## Live demo
_Add your Vercel/Netlify link here._
