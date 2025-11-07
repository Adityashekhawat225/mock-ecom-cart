import { useCart } from "../context/CartContext";
import axios from "axios";

const Checkout = () => {
  const { cart, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = async () => {
    const res = await axios.post("http://localhost:5000/api/checkout", { total });
    alert(`Payment Successful! Total: ₹${res.data.total}\nTime: ${res.data.timestamp}`);
    clearCart();
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <p className="text-lg mb-4">Total Amount: ₹{total}</p>
      <button
        onClick={handleCheckout}
        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
      >
        Pay Now
      </button>
    </div>
  );
};

export default Checkout;