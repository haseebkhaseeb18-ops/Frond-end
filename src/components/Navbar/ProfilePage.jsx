import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchUserOrders = async () => {
      try {
        // ✅ Make sure the URL matches the backend exactly: /user/:email
        const res = await axios.get(
          `https://server-mk5u.onrender.com/api/orders/user/${encodeURIComponent(
            user.email
          )}`
        );
        setOrders(res.data);
      } catch (error) {
        console.error("❌ Error fetching user orders:", error);
        alert(
          error.response?.data?.message ||
            "Failed to fetch your orders. Please check your backend route."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUserOrders();
  }, [user, navigate]);

  return (
    <div className="p-8 max-w-6xl mx-auto bg-white shadow rounded-2xl">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        👤 {user?.name}'s Orders
      </h2>

      {loading ? (
        <p className="text-center text-gray-600">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-gray-600">You have no orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order, index) => (
            <div
              key={order._id}
              className="border rounded-lg p-4 shadow-sm bg-gray-50"
            >
              <h3 className="font-semibold mb-2">
                Order #{index + 1} - {new Date(order.createdAt).toLocaleString()}
              </h3>
              <p className="text-gray-700">
                <strong>Address:</strong> {order.address}, {order.city} -{" "}
                {order.pincode}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Payment Method:</strong> {order.paymentMethod}
              </p>
              <p className="text-right mt-2 font-semibold text-gray-800">
  Status:{" "}
  <span
    className={order.status === "Delivered" ? "text-green-600" : "text-orange-600"}
  >
    {order.status}
  </span>
</p>


              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200 rounded-lg">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="py-2 px-4 border-b text-left">#</th>
                      <th className="py-2 px-4 border-b text-left">Product</th>
                      <th className="py-2 px-4 border-b text-left">Quantity</th>
                      <th className="py-2 px-4 border-b text-left">Price</th>
                      <th className="py-2 px-4 border-b text-left">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.products.map((item, i) => (
                      <tr
                        key={i}
                        className="hover:bg-gray-50 transition border-b"
                      >
                        <td className="py-2 px-4">{i + 1}</td>
                        <td className="py-2 px-4">{item.name}</td>
                        <td className="py-2 px-4">{item.quantity}</td>
                        <td className="py-2 px-4">₹{item.price}</td>
                        <td className="py-2 px-4">₹{item.price * item.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-right mt-2 font-semibold text-gray-800">
                Order Total: ₹
                {order.products.reduce(
                  (acc, item) => acc + item.price * item.quantity,
                  0
                )}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
