import React, { useState } from "react";
import axios from "axios";

const CheckoutPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://server-mk5u.onrender.com/api/orders", formData);
      console.log("✅ Order Submitted:", res.data);
      alert("✅ Order placed successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        pincode: "",
        paymentMethod: "",
      });
    } catch (error) {
      console.error("❌ Error submitting order:", error);
      alert("Failed to submit order. Please try again.");
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto bg-white shadow rounded-2xl">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        🧾 Customer Purchase Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold mb-1">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold mb-1">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Pincode</label>
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>
        </div>

        {/* Row 4 */}
        <div>
          <label className="block font-semibold mb-1">Payment Method</label>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
            required
          >
            <option value="">Select</option>
            <option value="COD">Cash on Delivery</option>
            <option value="Card">Credit/Debit Card</option>
            <option value="UPI">UPI</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
        >
          Submit Order
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;


























// import React, { useState } from "react";

// const CheckoutPage = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     city: "",
//     pincode: "",
//     paymentMethod: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Order Submitted:", formData);
//     alert("✅ Order placed successfully!");
//   };

//   return (
//     <div className="p-8 max-w-4xl mx-auto bg-white shadow rounded-2xl">
//       <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
//         🧾 Customer Purchase Form
//       </h2>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Row 1 */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           <div>
//             <label className="block font-semibold mb-1">Full Name</label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded-lg p-2"
//               required
//             />
//           </div>
//           <div>
//             <label className="block font-semibold mb-1">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded-lg p-2"
//               required
//             />
//           </div>
//         </div>

//         {/* Row 2 */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           <div>
//             <label className="block font-semibold mb-1">Phone Number</label>
//             <input
//               type="text"
//               name="phone"
//               value={formData.phone}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded-lg p-2"
//               required
//             />
//           </div>
//           <div>
//             <label className="block font-semibold mb-1">City</label>
//             <input
//               type="text"
//               name="city"
//               value={formData.city}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded-lg p-2"
//               required
//             />
//           </div>
//         </div>

//         {/* Row 3 */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           <div>
//             <label className="block font-semibold mb-1">Address</label>
//             <input
//               type="text"
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded-lg p-2"
//               required
//             />
//           </div>
//           <div>
//             <label className="block font-semibold mb-1">Pincode</label>
//             <input
//               type="text"
//               name="pincode"
//               value={formData.pincode}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded-lg p-2"
//               required
//             />
//           </div>
//         </div>

//         {/* Row 4 */}
//         <div>
//           <label className="block font-semibold mb-1">Payment Method</label>
//           <select
//             name="paymentMethod"
//             value={formData.paymentMethod}
//             onChange={handleChange}
//             className="w-full border border-gray-300 rounded-lg p-2"
//             required
//           >
//             <option value="">Select</option>
//             <option value="COD">Cash on Delivery</option>
//             <option value="Card">Credit/Debit Card</option>
//             <option value="UPI">UPI</option>
//           </select>
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
//         >
//           Submit Order
//         </button>
//       </form>
//     </div>
//   );
// };

// // ✅ This line is absolutely necessary:
// export default CheckoutPage;
