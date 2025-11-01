import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import ProfilePage from "./components/Navbar/ProfilePage";
import LoginPage from "./components/Navbar/LoginPage";
import RegisterPage from "./components/Navbar/RegisterPage";
import Hero from "./components/Hero/Hero";
import Categores from "./components/Categores/Categores";
import CartPage from "./components/Categores/CartPage";
import CategoryPage from "./components/Categores/CategoryPage";
import CheckoutPage from "./components/Categores/CheckoutPage";
import Products from "./components/Products/Products";
import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";
import AOS from "aos";
import "aos/dist/aos.css";

// ✅ Layout Component
const Layout = ({ handleOrderPopup, orderPopup, setOrderPopup }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleCartPage = () => navigate("/cart");

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      {/* Always show Navbar */}
      <Navbar handleCartPage={handleCartPage} />

      {/* Auth pages (simple layout) */}
      {isAuthPage ? (
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      ) : (
        <>
          {/* Main Routes */}
          <Routes>
            <Route path="/" element={<Hero handleOrderPopup={handleOrderPopup} />} />
            <Route path="/category/:id" element={<CategoryPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>

          {/* Common Components */}
          {location.pathname === "/" && (
            <>
              <Categores />
              <Products />
              <TopProducts handleOrderPopup={handleOrderPopup} />
              <Banner />
              <Subscribe />
              <Products />
              <Testimonials />
              <Footer />
              <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
            </>
          )}
        </>
      )}
    </>
  );
};

// ✅ Main App Component
const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };

  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200 min-h-screen">
      <Router>
        <Layout
          handleOrderPopup={handleOrderPopup}
          orderPopup={orderPopup}
          setOrderPopup={setOrderPopup}
        />
      </Router>
    </div>
  );
};

export default App;

























// // import React from "react";
// // import TopProducts from "./components/TopProducts";
// // import Products from "./components/Products";

// // function App() {
// //   return (
// //     <div>
// //       <TopProducts />   {/* Categories Row */}
// //       <Products />      {/* Products Grid */}
// //     </div>
// //   );
// // }

// // export default App;