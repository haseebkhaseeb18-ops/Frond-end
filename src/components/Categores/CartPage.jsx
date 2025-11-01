
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // ✅ Fetch cart from backend
  const fetchCart = async () => {
    try {
      const res = await axios.get("https://server-mk5u.onrender.com/api/cart");
      // Filter out any invalid/null products just in case
      const validItems = (res.data.cart || []).filter(
        (item) => item && item.product
      );
      setCartItems(validItems);
    } catch (err) {
      console.error("Failed to fetch cart:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ✅ Remove single item
  const handleRemove = async (productId) => {
    try {
      await axios.delete(`https://server-mk5u.onrender.com/api/cart/remove/${productId}`);
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Clear all cart
  const handleClearCart = async () => {
    try {
      await axios.delete("https://server-mk5u.onrender.com/api/cart/clear");
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-600">
        🛒 Your cart is empty.
      </div>
    );
  }

  // ✅ Safely calculate total
  const totalPrice = cartItems.reduce((acc, item) => {
    if (!item?.product) return acc;
    return acc + (item.product.price || 0) * (item.quantity || 1);
  }, 0);

  // ✅ Navigate to checkout form
  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto bg-white rounded-2xl shadow">
      <h2 className="text-3xl font-bold mb-6 text-center">🛒 Your Cart</h2>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left side: 2-column grid for cart items */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cartItems.map(
            (item) =>
              item.product && (
                <div
                  key={item.product._id}
                  className="bg-gray-50 p-4 rounded-xl shadow-md flex flex-col items-center"
                >
                  {item.product.image && (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-32 h-32 object-cover rounded-md mb-2"
                    />
                  )}
                  <h3 className="text-lg font-semibold text-center">
                    {item.product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Qty: {item.quantity}
                  </p>
                  <p className="font-bold text-green-600 mt-1">
                    ₹{(item.product.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleRemove(item.product._id)}
                    className="mt-3 bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500 transition"
                  >
                    Remove
                  </button>
                </div>
              )
          )}
        </div>

        {/* Right side: summary */}
        <div className="w-full lg:w-1/3 bg-gray-50 p-6 rounded-xl shadow-md h-fit">
          <h3 className="text-xl font-bold mb-4">Cart Summary</h3>

          <div className="flex flex-wrap mb-2">
            {cartItems.map(
              (item) =>
                item.product && (
                  <span
                    key={item.product._id}
                    className="bg-blue-100 text-blue-800 text-sm font-medium px-2 py-1 rounded mr-2 mb-2"
                  >
                    {item.product.name}
                  </span>
                )
            )}
          </div>

          <div className="flex flex-wrap">
            {cartItems.map(
              (item) =>
                item.product && (
                  <span
                    key={item.product._id + "-price"}
                    className="bg-green-100 text-green-800 text-sm font-medium px-2 py-1 rounded mr-2 mb-2"
                  >
                    ₹{(item.product.price * item.quantity).toFixed(2)}
                  </span>
                )
            )}
          </div>

          <div className="mt-4 flex justify-between items-center">
            <span className="font-semibold text-gray-700">Total:</span>
            <span className="font-bold text-green-600">
              ₹{totalPrice.toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleClearCart}
            className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
          >
            Clear All
          </button>

          <button
            onClick={handleCheckout}
            className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;






















