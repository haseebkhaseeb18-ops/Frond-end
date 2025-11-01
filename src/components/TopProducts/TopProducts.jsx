import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const TopProducts = () => {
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
      <h2 className="text-xl font-bold mb-4">Trending Products</h2>
      <div className="flex overflow-x-auto space-x-6 pb-4 hide-scrollbar">
        {products.length > 0 ? (
          products.map((product) => (
            <div
              key={product._id}
              className="bg-white shadow-md rounded-xl p-4 flex-shrink-0 w-64 hover:shadow-lg transition transform hover:scale-105 flex flex-col items-center text-center"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover rounded-lg"
              />
              <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
              <p className="text-blue-600 font-bold mt-2 text-lg">
                ₹{product.price || "0"}
              </p>
              <button
                onClick={() => handleAddToCart(product)}
                className="mt-3 w-full bg-blue-500 text-white py-2.5 rounded-lg hover:bg-blue-600 transition"
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No products available.</p>
        )}
      </div>
    </div>
  );
};

export default TopProducts;




































// import React from "react";
// import Img1 from "../../assets/shirt/shirt.png";
// import Img2 from "../../assets/shirt/shirt2.png";
// import Img3 from "../../assets/shirt/shirt3.png";
// import { FaStar } from "react-icons/fa";

// const ProductsData = [
//   {
//     id: 1,
//     img: Img1,
//     title: "Casual Wear",
//     description:
//       "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//   },
//   {
//     id: 2,
//     img: Img2,
//     title: "Printed shirt",
//     description:
//       "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//   },
//   {
//     id: 3,
//     img: Img3,
//     title: "Women shirt",
//     description:
//       "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//   },
// ];
// const TopProducts = ({ handleOrderPopup }) => {
//   return (
//     <div>
//       <div className="container">
//         {/* Header section */}
//         <div className="text-left mb-24">
//           <p data-aos="fade-up" className="text-sm text-primary">
//             Top Rated Products for you
//           </p>
//           <h1 data-aos="fade-up" className="text-3xl font-bold">
//             Best Products
//           </h1>
//           <p data-aos="fade-up" className="text-xs text-gray-400">
//             Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
//             asperiores modi Sit asperiores modi
//           </p>
//         </div>
//         {/* Body section */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
//           {ProductsData.map((data) => (
//             <div
//               data-aos="zoom-in"
//               className="rounded-2xl bg-white dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-[300px]"
//             >
//               {/* image section */}
//               <div className="h-[100px]">
//                 <img
//                   src={data.img}
//                   alt=""
//                   className="max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
//                 />
//               </div>
//               {/* details section */}
//               <div className="p-4 text-center">
//                 {/* star rating */}
//                 <div className="w-full flex items-center justify-center gap-1">
//                   <FaStar className="text-yellow-500" />
//                   <FaStar className="text-yellow-500" />
//                   <FaStar className="text-yellow-500" />
//                   <FaStar className="text-yellow-500" />
//                 </div>
//                 <h1 className="text-xl font-bold">{data.title}</h1>
//                 <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2">
//                   {data.description}
//                 </p>
//                 <button
//                   className="bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary"
//                   onClick={handleOrderPopup}
//                 >
//                   Order Now
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TopProducts;



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const TopProducts = () => {
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/categories") // backend categories API
//       .then((res) => {
//         console.log("✅ Categories API Response:", res.data); // log full response
//         setCategories(res.data);
//       })
//       .catch((err) => console.error("❌ Error fetching categories:", err));
//   }, []);

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">Trending Products</h2>
//       <div className="flex space-x-6 overflow-x-auto scrollbar-hide py-2">
//         {categories.map((category) => {
//           console.log("🖼️ Category Image:", category.image); // log each image URL

//           return (
//             <div
//               key={category._id}
//               className="min-w-[200px] bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition text-center flex-shrink-0"
//             >
//               <img
//                 src={category.image || "https://via.placeholder.com/150"}
//                 alt={category.name}
//                 className="w-full h-40 object-cover rounded-md"
//               />
//               <h3 className="mt-3 text-lg font-semibold">{category.name}</h3>
//               <button className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
//                 View
//               </button>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default TopProducts;




