
// src/pages/CategoryPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const CategoryPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const categoryName = location.state?.categoryName || "Category";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // ✅ Fetch products by category
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `https://server-mk5u.onrender.com/api/products/category/${id}`
        );
        const data = Array.isArray(res.data) ? res.data : [];
        setProducts(data);
      } catch (error) {
        console.error("❌ Error fetching products:", error);
        setErrorMsg("Failed to load products for this category.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [id]);

  // ✅ Add to Cart handler using backend API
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
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-lg font-semibold text-gray-600 animate-pulse">
          Loading products...
        </p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="text-center mt-10 text-red-600 font-medium">
        {errorMsg}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-600">
        No products found in{" "}
        <span className="font-semibold">{categoryName}</span>.
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white rounded-2xl shadow">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">
          🛍️ Products in {categoryName}
        </h2>
        <p className="text-gray-500 text-sm">
          Explore all items available under this category.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-gray-50 border border-gray-200 shadow-md rounded-xl overflow-hidden hover:shadow-lg hover:border-primary transition duration-300 flex flex-col"
          >
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
            )}

            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
              <p className="text-gray-600 text-sm flex-grow">
                {product.description || "No description available."}
              </p>

              <div className="mt-3 flex items-center justify-between">
                <p className="font-bold text-green-600">₹{product.price}</p>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="bg-blue-500 text-white px-4 py-1 rounded-full hover:bg-blue-600 transition duration-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;


















// // src/pages/CategoryPage.jsx
// import React, { useEffect, useState } from "react";
// import { useParams, useLocation } from "react-router-dom";
// import axios from "axios";

// const CategoryPage = () => {
//   const { id } = useParams(); // ✅ category ID from URL
//   const location = useLocation();
//   const categoryName = location.state?.categoryName || "Category";

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [errorMsg, setErrorMsg] = useState("");

//   // ✅ Fetch products belonging to this category
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await axios.get(
//           `http://localhost:5000/api/products/category/${id}`
//         );
//         const data = Array.isArray(res.data) ? res.data : [];
//         setProducts(data);
//       } catch (error) {
//         console.error("❌ Error fetching products:", error);
//         setErrorMsg("Failed to load products for this category.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [id]);

//   // ✅ Loading state
//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <p className="text-lg font-semibold text-gray-600 animate-pulse">
//           Loading products...
//         </p>
//       </div>
//     );
//   }

//   // ✅ Error state
//   if (errorMsg) {
//     return (
//       <div className="text-center mt-10 text-red-600 font-medium">
//         {errorMsg}
//       </div>
//     );
//   }

//   // ✅ Empty state
//   if (products.length === 0) {
//     return (
//       <div className="text-center mt-10 text-gray-600">
//         No products found in <span className="font-semibold">{categoryName}</span>.
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 max-w-6xl mx-auto bg-white rounded-2xl shadow">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h2 className="text-3xl font-bold mb-2">
//           🛍️ Products in {categoryName}
//         </h2>
//         <p className="text-gray-500 text-sm">
//           Explore all items available under this category.
//         </p>
//       </div>

//       {/* Products Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//         {products.map((product) => (
//           <div
//             key={product._id}
//             className="bg-gray-50 border border-gray-200 shadow-md rounded-xl overflow-hidden hover:shadow-lg hover:border-primary transition duration-300 flex flex-col"
//           >
//             {product.image && (
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-48 object-cover"
//               />
//             )}

//             <div className="p-4 flex flex-col flex-grow">
//               <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
//               <p className="text-gray-600 text-sm flex-grow">
//                 {product.description || "No description available."}
//               </p>

//               <div className="mt-3 flex items-center justify-between">
//                 <p className="font-bold text-green-600">₹{product.price}</p>
//                 <button className="bg-primary text-white px-4 py-1 rounded-full hover:bg-primary/90 transition duration-300">
//                   Add to Cart
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryPage;

















// import React, { useEffect, useState } from "react";
// import { useParams, useLocation } from "react-router-dom";
// import axios from "axios";

// const CategoryPage = () => {
//   const { id } = useParams(); // ✅ category ID from URL
//   const location = useLocation();
//   const categoryName = location.state?.categoryName || "Category";

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         // ✅ Correct API endpoint for products by category
//         const res = await axios.get(
//           `http://localhost:5000/api/products/category/${id}`
//         );
//         setProducts(Array.isArray(res.data) ? res.data : []);
//       } catch (error) {
//         console.error("❌ Error fetching products:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [id]);

//   if (loading)
//     return <p className="text-center mt-10">Loading...</p>;

//   if (products.length === 0)
//     return (
//       <p className="text-center mt-10">
//         No products found in {categoryName}.
//       </p>
//     );

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">
//         Products in {categoryName}
//       </h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {products.map((product) => (
//           <div
//             key={product._id}
//             className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
//           >
//             {product.image && (
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-40 object-cover rounded-lg"
//               />
//             )}
//             <h3 className="mt-3 text-lg font-semibold">
//               {product.name}
//             </h3>
//             <p className="text-gray-600 text-sm mt-2">
//               {product.description}
//             </p>
//             <p className="mt-2 font-bold text-green-600">
//               ₹{product.price}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryPage;







