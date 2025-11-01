
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Categores = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("https://server-mk5u.onrender.com/api/categories");
        setCategories(res.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  if (categories.length === 0) {
    return <p className="text-center mt-10">No categories available.</p>;
  }

  const handleViewCategory = (cat) => {
    // ✅ pass category ID & name
    navigate(`/category/${cat._id}`, { state: { categoryName: cat.name } });//
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Categories</h2>

      <div className="flex overflow-x-auto space-x-6 py-4 hide-scrollbar">
        {categories.map((cat) => (
          <div
            key={cat._id}
            className="bg-white shadow-md rounded-xl p-4 flex-shrink-0 w-64 hover:shadow-lg transition transform hover:scale-105 flex flex-col items-center text-center"
          >
            {cat.image && (
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-40 object-cover rounded-lg"
              />
            )}
            <h3 className="mt-3 text-lg font-semibold">{cat.name}</h3>
            {cat.description && (
              <p className="text-gray-600 text-sm text-center mt-2">
                {cat.description}
              </p>
            )}

            <button
              onClick={() => handleViewCategory(cat)}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              View {cat.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categores;

























// // src/components/Categores.jsx
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Categores = () => {
//   const [categories, setCategories] = useState([]);
//   const navigate = useNavigate();

//   // ✅ Fetch categories from your backend
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/categories");
//         setCategories(Array.isArray(res.data) ? res.data : []);
//       } catch (error) {
//         console.error("❌ Error fetching categories:", error);
//       }
//     };
//     fetchCategories();
//   }, []);

//   // ✅ Handle navigation to category page
//   const handleViewCategory = (cat) => {
//     navigate(`/category/${cat._id}`, { state: { categoryName: cat.name } });
//   };

//   if (categories.length === 0) {
//     return <p className="text-center mt-10">No categories available.</p>;
//   }

//   return (
//     <div className="mt-14 mb-12">
//       <div className="container">
//         {/* Header section */}
//         <div className="text-center mb-10 max-w-[600px] mx-auto">
//           <p data-aos="fade-up" className="text-sm text-primary">
//             Explore Categories
//           </p>
//           <h1 data-aos="fade-up" className="text-3xl font-bold">
//             Categories
//           </h1>
//           <p data-aos="fade-up" className="text-xs text-gray-400">
//             Browse our top product categories and find what you love.
//           </p>
//         </div>

//         {/* Body section */}
//         <div className="relative">
//           <div
//             className="flex gap-5 overflow-x-auto scroll-smooth pb-4 px-2 hide-scrollbar"
//             style={{ scrollBehavior: "smooth" }}
//           >
//             {categories.map((cat, index) => (
//               <div
//                 data-aos="fade-up"
//                 data-aos-delay={index * 100}
//                 key={cat._id}
//                 className="flex-shrink-0 w-[180px] sm:w-[200px] md:w-[220px] space-y-3 cursor-pointer"
//                 onClick={() => handleViewCategory(cat)}
//               >
//                 <img
//                   src={cat.image || "https://via.placeholder.com/150"}
//                   alt={cat.name}
//                   className="h-[220px] w-full object-cover rounded-md shadow-md hover:scale-105 duration-300"
//                 />
//                 <div>
//                   <h3 className="font-semibold text-center">{cat.name}</h3>
//                   <p className="text-sm text-gray-600 text-center line-clamp-2">
//                     {cat.description || "No description available."}
//                   </p>
//                   <button
//                     onClick={() => handleViewCategory(cat)}
//                     className="mt-3 bg-primary text-white px-4 py-1 rounded-full hover:bg-primary/90 transition duration-300 block mx-auto"
//                   >
//                     View {cat.name}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Categores;

















// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Categores = () => {
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/categories");
//         setCategories(res.data);
//       } catch (error) {
//         console.error("Error fetching categories:", error);
//       }
//     };
//     fetchCategories();
//   }, []);

//   if (categories.length === 0) {
//     return <p className="text-center mt-10">No categories available.</p>;
//   }

//   return (
//     <div className="max-w-6xl mx-auto p-6">
//       <h2 className="text-2xl font-bold mb-4">Categories</h2>

//       {/* Horizontal scroll container with hidden scrollbar */}
//       <div className="flex overflow-x-auto space-x-4 py-4 hide-scrollbar">
//         {categories.map((cat) => (
//           <div
//             key={cat._id || cat.name}
//             className="bg-white shadow-md rounded-lg p-4 flex-shrink-0 w-64 flex flex-col items-center"
//           >
//             {cat.image && (
//               <img
//                 src={cat.image}
//                 alt={cat.name}
//                 className="w-32 h-32 object-cover rounded mb-4"
//               />
//             )}
//             <h3 className="text-lg font-semibold">{cat.name}</h3>
//             {cat.description && (
//               <p className="text-gray-600 text-center mt-2">
//                 {cat.description}
//               </p>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Categores;











// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Categores = () => {
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/categories");
//         setCategories(res.data);
//       } catch (error) {
//         console.error("Error fetching categories:", error);
//       }
//     };
//     fetchCategories();
//   }, []);

//   if (categories.length === 0) {
//     return <p className="text-center mt-10">No categories available.</p>;
//   }

//   return (
//     <div className="max-w-6xl mx-auto p-6">
//       <h2 className="text-2xl font-bold mb-4">Categories</h2>

//       {/* Horizontal scroll container */}
//       <div className="flex overflow-x-auto space-x-4 py-4 scrollbar-hide">
//         {categories.map((cat) => (
//           <div
//             key={cat._id || cat.name}
//             className="bg-white shadow-md rounded-lg p-4 flex-shrink-0 w-64 flex flex-col items-center"
//           >
//             {cat.image && (
//               <img
//                 src={cat.image}
//                 alt={cat.name}
//                 className="w-32 h-32 object-cover rounded mb-4"
//               />
//             )}
//             <h3 className="text-lg font-semibold">{cat.name}</h3>
//             {cat.description && (
//               <p className="text-gray-600 text-center mt-2">{cat.description}</p>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Categores;


