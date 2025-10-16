# 🍴 Food Delivery React App

A responsive food delivery web app built with **React.js (Vite)** and **JavaScript**, featuring dynamic menus, cart management, checkout, and order tracking UI.

## ✨ Features
- Browse menu items and categories
- Add/remove items from cart, quantity controls
- Checkout form (name, address, phone)
- Simulated order tracking: *Placed → Preparing → Out for Delivery → Delivered*
- Clean responsive UI without heavy CSS frameworks

## 🧰 Tech Stack
- React 18 + React Router
- Vite (dev/build)
- Context API + useReducer (cart state)
- Single CSS file

## 🚀 Getting Started
```bash
npm install
npm run dev
# open http://localhost:5173
```

## 📁 Structure
```
src/
  components/      # Navbar, Footer, MenuCard, CartItem
  context/         # CartContext (state)
  data/            # menuData.js
  pages/           # Home, Menu, Cart, Checkout, OrderStatus
  App.jsx          # routes
  main.jsx         # app bootstrap
public/
  images/          # placeholders
```

## 🧭 Next Steps

- Connect a real backend (Node/Express or Firebase)
- Persist cart & orders (localStorage / DB)
- Add search, filters, categories
- Stripe (test mode) checkout
- User accounts (Auth)
