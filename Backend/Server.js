const express = require("express");
const cors = require("cors");
const products = require("./data/products");

const app = express();
app.use(cors());
app.use(express.json());

let cart = [];

// Get products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Add to cart
app.post("/api/cart", (req, res) => {
  const { productId, qty } = req.body;
  const item = cart.find(i => i.productId === productId);
  if (item) {
    item.qty += qty;
  } else {
    cart.push({ productId, qty });
  }
  res.json(cart);
});

// Remove from cart
app.delete("/api/cart/:id", (req, res) => {
  cart = cart.filter(i => i.productId !== parseInt(req.params.id));
  res.json(cart);
});

// Get cart & total
app.get("/api/cart", (req, res) => {
  const detailedCart = cart.map(c => {
    const product = products.find(p => p.id === c.productId);
    return { ...product, qty: c.qty, total: c.qty * product.price };
  });
  const total = detailedCart.reduce((sum, item) => sum + item.total, 0);
  res.json({ items: detailedCart, total });
});

// Checkout
app.post("/api/checkout", (req, res) => {
  const timestamp = new Date().toISOString();
  res.json({ total: req.body.total, timestamp });
});

app.listen(5000, () => console.log("Server running on port 5000"));