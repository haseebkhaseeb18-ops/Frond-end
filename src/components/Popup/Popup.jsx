import React, { useEffect, useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import axios from "axios";

const Popup = ({ orderPopup, setOrderPopup }) => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
    try {
      const res = await axios.get("https://server-mk5u.onrender.com/api/cart");
      setCartItems(res.data.cart);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (orderPopup) {
      fetchCart();
    }
  }, [orderPopup]);

  const handleRemove = async (productId) => {
    try {
      await axios.delete(`https://server-mk5u.onrender.com/api/cart/remove/${productId}`);
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const handleClearCart = async () => {
    try {
      await axios.delete("https://server-mk5u.onrender.com/api/cart/clear");
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  if (!orderPopup) return null;

  return (
    <div className="popup">
      <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[90%] max-w-md">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold">🛒 Your Cart</h1>
            <IoCloseOutline
              className="text-2xl cursor-pointer"
              onClick={() => setOrderPopup(false)}
            />
          </div>

          <div className="overflow-y-auto max-h-[70vh] space-y-4">
            {cartItems.length === 0 ? (
              <p className="text-center text-gray-600 py-4">
                Your cart is empty.
              </p>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div
                    key={item.product._id}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm"
                  >
                    <div className="flex items-center space-x-3">
                      {item.product.image && (
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-12 h-12 object-cover rounded-md"
                        />
                      )}
                      <div>
                        <h3 className="font-semibold text-sm">
                          {item.product.name}
                        </h3>
                        <p className="text-gray-500 text-xs">
                          Qty: {item.quantity}
                        </p>
                        <p className="text-green-600 font-bold text-sm">
                          ₹{(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemove(item.product._id)}
                      className="text-red-500 hover:text-red-600 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <div className="flex justify-between items-center border-t pt-4 mt-4">
                  <button
                    onClick={handleClearCart}
                    className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600 transition"
                  >
                    Clear
                  </button>
                  <p className="font-semibold text-lg">
                    Total: ₹{totalPrice.toFixed(2)}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popup;





















// import React, { useEffect, useState } from "react";
// import { IoCloseOutline } from "react-icons/io5";

// const Popup = ({ orderPopup, setOrderPopup }) => {
//   const [cartItems, setCartItems] = useState([]);

//   // ✅ Load cart items when popup opens
//   useEffect(() => {
//     if (orderPopup) {
//       const cart = JSON.parse(localStorage.getItem("cart")) || [];
//       setCartItems(cart);
//     }
//   }, [orderPopup]);

//   // ✅ Remove an item from cart
//   const handleRemove = (id) => {
//     const updated = cartItems.filter((item) => item._id !== id);
//     setCartItems(updated);
//     localStorage.setItem("cart", JSON.stringify(updated));
//   };

//   // ✅ Clear all items
//   const handleClearCart = () => {
//     setCartItems([]);
//     localStorage.removeItem("cart");
//   };

//   // ✅ Total price
//   const totalPrice = cartItems.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0
//   );

//   return (
//     <>
//       {orderPopup && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[90%] max-w-md">
//               <div className="flex items-center justify-between mb-4">
//                 <h1 className="text-xl font-bold">🛒 Your Cart</h1>
//                 <IoCloseOutline
//                   className="text-2xl cursor-pointer"
//                   onClick={() => setOrderPopup(false)}
//                 />
//               </div>

//               {/* ✅ Cart List */}
//               <div className="overflow-y-auto max-h-[70vh] space-y-4">
//                 {cartItems.length === 0 ? (
//                   <p className="text-center text-gray-600 py-4">
//                     Your cart is empty.
//                   </p>
//                 ) : (
//                   <>
//                     {cartItems.map((item) => (
//                       <div
//                         key={item._id}
//                         className="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm"
//                       >
//                         <div className="flex items-center space-x-3">
//                           {item.image && (
//                             <img
//                               src={item.image}
//                               alt={item.name}
//                               className="w-12 h-12 object-cover rounded-md"
//                             />
//                           )}
//                           <div>
//                             <h3 className="font-semibold text-sm">
//                               {item.name}
//                             </h3>
//                             <p className="text-gray-500 text-xs">
//                               Qty: {item.quantity}
//                             </p>
//                             <p className="text-green-600 font-bold text-sm">
//                               ₹{(item.price * item.quantity).toFixed(2)}
//                             </p>
//                           </div>
//                         </div>

//                         <button
//                           onClick={() => handleRemove(item._id)}
//                           className="text-red-500 hover:text-red-600 text-sm font-medium"
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     ))}

//                     {/* ✅ Footer: Clear Cart + Total */}
//                     <div className="flex justify-between items-center border-t pt-4 mt-4">
//                       <button
//                         onClick={handleClearCart}
//                         className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600 transition"
//                       >
//                         Clear
//                       </button>
//                       <p className="font-semibold text-lg">
//                         Total: ₹{totalPrice.toFixed(2)}
//                       </p>
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Popup;


























// import React from "react";
// import { IoCloseOutline } from "react-icons/io5";

// const Popup = ({ orderPopup, setOrderPopup, children }) => {
//   return (
//     <>
//       {orderPopup && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[90%] max-w-md">
//               <div className="flex items-center justify-between mb-4">
//                 <h1 className="text-xl font-bold">🛒 Your Cart</h1>
//                 <IoCloseOutline
//                   className="text-2xl cursor-pointer"
//                   onClick={() => setOrderPopup(false)}
//                 />
//               </div>
//               <div className="overflow-y-auto max-h-[70vh]">
//                 {children}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Popup;













// import React from "react";
// import { IoCloseOutline } from "react-icons/io5";

// const Popup = ({ orderPopup, setOrderPopup }) => {
  
//   return (
//     <>
//       {orderPopup && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[300px]">
//               {/* header */}
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h1>Order Now</h1>
//                 </div>
//                 <div>
//                   <IoCloseOutline
//                     className="text-2xl cursor-pointer "
//                     onClick={() => setOrderPopup(false)}
//                   />
//                 </div>
//               </div>
//               {/* form section */}
//               <div className="mt-4">
//                 <input
//                   type="text"
//                   placeholder="Name"
//                   className=" w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
//                 />
//                 <input
//                   type="email"
//                   placeholder="Email"
//                   className=" w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Address"
//                   className=" w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
//                 />
//                 <div className="flex justify-center">
//                   <button onClick={() => handleAddToCart(product)} className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full ">
//                     Order Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Popup;

