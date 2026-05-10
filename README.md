# BuahInBox 🍉

BuahInBox is a full-stack fruit ordering web application that allows users to browse, customize, and order fruit platters, fruit skewers, fruit cups, and artisanal fruit arrangements online.

The system includes product customization, shopping cart management, checkout system, order management, filtering, and sorting features.

VIDEO PRESENTATION LINK:
https://drive.google.com/file/d/1bFxXhfrImlUQ0_PQa7aMMD0Pe8DHt_0K/view?usp=sharing

---

# Features

## Customer Features

- Browse fruit menu
- Product category filtering
- Product sorting
- Customize fruit selections
- Add products to cart
- Checkout system
- View order history
- Responsive mobile-friendly UI

---

# Product Categories

- Fruit Platter
- Fruit Skewer
- Fruit Cup
- Artisanal

---

# Advanced Features

## 1. Filtering

Users can filter products by category:
- Fruit Platter
- Fruit Skewer
- Fruit Cup
- Artisanal

This improves browsing experience and allows users to quickly find products they are interested in.

---

## 2. Sorting

Users can sort products by:
- Price: Low to High
- Price: High to Low
- Name: A-Z
- Name: Z-A

This improves usability and product discovery.

---

# Technologies Used

## Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- TanStack React Query
- shadcn/ui

## Backend
- Node.js
- Express.js

## Database
- PostgreSQL

---

# Database Tables

## products
Stores all product information.

## fruits
Stores fruit options for customization.

## cart_items
Stores shopping cart items.

## orders
Stores customer order information.

---

# Installation Guide

## 1. Clone Project

```bash
git clone YOUR_GITHUB_LINK
```

---

## 2. Install Frontend Dependencies

```bash
cd "BuahinBox Web"
npm install
```

---

## 3. Install Backend Dependencies

```bash
cd "BuahinBox Backend"
npm install
```

---

# Environment Variables

Create `.env` inside backend:

```env
PORT=5000

DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost
DB_PORT=5432
DB_NAME=buahinbox
```

Create `.env.local` inside frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

---

# Running the Project

## Backend

```bash
cd "BuahinBox Backend"
node server.js
```

Backend runs on:

```plaintext
http://localhost:5000
```

---

## Frontend

```bash
cd "BuahinBox Web"
npm run dev
```

Frontend runs on:

```plaintext
http://localhost:5173
```

---

# API Endpoints

## Products

```plaintext
GET /api/products
POST /api/products
PUT /api/products/:id
DELETE /api/products/:id
```

---

## Fruits

```plaintext
GET /api/fruits
POST /api/fruits
PUT /api/fruits/:id
DELETE /api/fruits/:id
```

---

## Cart

```plaintext
GET /api/cart
POST /api/cart
PUT /api/cart/:id
DELETE /api/cart/:id
```

---

## Orders

```plaintext
GET /api/orders
POST /api/orders
PUT /api/orders/:id
DELETE /api/orders/:id
```

---

# Folder Structure

```plaintext
BuahinBox Web/
│
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.local
├── components.json
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md


```plaintext
BuahinBox Backend/
│
├── config/
│   └── db.js
│
├── routes/
│   ├── authRoutes.js
│   ├── cartRoutes.js
│   ├── fruitRoutes.js
│   ├── orderRoutes.js
│   └── productRoutes.js
│
├── .env
└── server.js
```
```

---

# Author

Ammar Husaini

---

# License

This project is for first phase of fully functional website to buy fruit platter.