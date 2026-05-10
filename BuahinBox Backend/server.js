require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const productRoutes = require("./routes/productRoutes");
const fruitRoutes = require("./routes/fruitRoutes");
const app = express();

/*
========================================
MIDDLEWARE
========================================
*/

app.use(cors());

app.use(express.json());

/*
========================================
API ROUTES
========================================
*/

app.use("/api/auth", authRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/products", productRoutes);

app.use("/api/fruits", fruitRoutes);

/*
========================================
ROOT ROUTE
========================================
*/

app.get("/", (req, res) => {
  res.send("BuahInBox Backend API Running");
});

/*
========================================
404 HANDLER
========================================
*/

app.get("/api", (req, res) => {
  res.json({ message: "BuahInBox API is running" });
});

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});


/*
========================================
START SERVER
========================================
*/

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});