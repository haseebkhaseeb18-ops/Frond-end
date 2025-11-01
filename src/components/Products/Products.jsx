import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
const navigate = useNavigate();


  // Fetch products
  useEffect(() => {
    axios
      .get("https://server-mk5u.onrender.com/api/products")
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.products;
        setProducts(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  // ✅ Add product to cart and store in localStorage
  const handleAddToCart = async (product) => {
    try {
      const res = await axios.post("https://server-mk5u.onrender.com/api/cart/add", {
        productId: product._id,
        quantity: 1,
      });

      if (res.data && Array.isArray(res.data.cart)) {
        console.log("✅ Cart updated:", res.data.cart);
        // Navigate to cart page after adding
        navigate("/cart");
      }
    } catch (err) {
      console.error("❌ Failed to add item to cart:", err);
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Popular Products</h2>
      <div className="flex space-x-6 overflow-x-auto py-4 hide-scrollbar">
        {products?.map((product, index) => (
          <div
            key={product._id || index}
            className="bg-white shadow-md rounded-xl p-4 flex-shrink-0 w-64 hover:shadow-lg transition transform hover:scale-105 flex flex-col items-center text-center"
          >
            <img
              src={product.image}
              alt={product.name || "Product"}
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="mt-2 font-semibold text-lg">{product.name}</h3>
            <p className="text-blue-600 font-bold mt-1 text-lg">
              ₹{product.price || "0"}
            </p>
            <p className="text-sm text-gray-400">
              Category: {product?.category?.name || "Uncategorized"}
            </p>
            <button
              onClick={() => handleAddToCart(product)}
              className="mt-3 w-full bg-blue-500 text-white py-2.5 rounded-lg hover:bg-blue-600 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;






















// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch products
//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/products")
//       .then((res) => {
//         const data = Array.isArray(res.data) ? res.data : res.data.products;
//         setProducts(data || []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("❌ Error fetching products:", err);
//         setLoading(false);
//       });
//   }, []);

//   // Add product to cart
//   const handleAddToCart = (product) => {
//     const cart = JSON.parse(localStorage.getItem("cart")) || [];
//     const existing = cart.find((item) => item._id === product._id);

//     if (existing) {
//       // Increment quantity if product exists
//       existing.quantity += 1;
//     } else {
//       cart.push({ ...product, quantity: 1 });
//     }

//     localStorage.setItem("cart", JSON.stringify(cart));
//     alert(`${product.name} added to cart!`);
//   };

//   if (loading) {
//     return <p className="text-center mt-10">Loading products...</p>;
//   }

//   return (
//     <div className="p-8">
//       <h2 className="text-2xl font-bold mb-6">Popular Products</h2>
//       <div className="flex space-x-6 overflow-x-auto py-4 hide-scrollbar">
//         {products?.map((product, index) => (
//           <div
//             key={product._id || index}
//             className="bg-white shadow-md rounded-xl p-4 flex-shrink-0 w-64 hover:shadow-lg transition transform hover:scale-105 flex flex-col items-center text-center"
//           >
//             <img
//               src={product.image}
//               alt={product.name || "Product"}
//               className="w-full h-40 object-cover rounded-lg"
//             />
//             <p className="text-blue-600 font-bold mt-2 text-lg">
//               ₹{product.price || "0"}
//             </p>
//             <p className="text-sm text-gray-400">
//               Category: {product?.category?.name || "Uncategorized"}
//             </p>
//             <button
//               onClick={() => handleAddToCart(product)}
//               className="mt-3 w-full bg-blue-500 text-white py-2.5 rounded-lg hover:bg-blue-600 transition"
//             >
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;


























// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/products")
//       .then((res) => {
//         const data = Array.isArray(res.data) ? res.data : res.data.products;
//         setProducts(data || []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("❌ Error fetching products:", err);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="p-8">
//       <h2 className="text-2xl font-bold mb-6">Popular Products</h2>

//       {/* Horizontal scroll container with hidden scrollbar */}
//       <div className="flex space-x-6 overflow-x-auto py-4 hide-scrollbar">
//         {products?.map((product, index) => (
//           <div
//             key={product._id || index}
//             className="bg-white shadow-md rounded-xl p-4 flex-shrink-0 w-64 hover:shadow-lg transition transform hover:scale-105 flex flex-col items-center text-center"
//           >
//             <img
//               src={product.image}
//               alt={product.name || "Product"}
//               className="w-full h-40 object-cover rounded-lg"
//             />
//             <p className="text-blue-600 font-bold mt-2 text-lg">
//               ₹{product.price || "0"}
//             </p>
//             <p className="text-sm text-gray-400">
//               Category: {product?.category?.name || "Uncategorized"}
//             </p>
//             <button className="mt-3 w-full bg-blue-500 text-white py-2.5 rounded-lg hover:bg-blue-600 transition">
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;









// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Products = () => {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/products") // backend products API
//       .then((res) => setProducts(res.data))
//       .catch((err) => console.error("❌ Error fetching products:", err));
//   }, []);

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">Poppular Products</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {products.map((product) => (
//           <div
//             key={product._id}
//             className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
//           >
//             <img
//               src={product.img || "https://via.placeholder.com/150"}
//               alt={product.name}
//               className="w-full h-40 object-cover rounded-md"
//             />
//             <h2 className="text-lg font-semibold mt-3">{product.name}</h2>
//             <p className="text-gray-500 text-sm">
//               {product.description || "No description available"}
//             </p>
//             <p className="text-blue-600 font-bold mt-2">₹{product.price}</p>
//             <p className="text-sm text-gray-400">
//               Category: {product?.category?.name || "Uncategorized"}
//             </p>
//             <button className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;




