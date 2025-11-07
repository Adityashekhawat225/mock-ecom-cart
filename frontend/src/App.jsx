import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <Router>
        <nav className="bg-gray-900 text-white p-4 flex justify-between">
          <h1 className="font-bold text-xl">🛍 Mock Ecom</h1>
          <div className="space-x-4">
            <Link to="/">Products</Link>
            <Link to="/cart">Cart</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;