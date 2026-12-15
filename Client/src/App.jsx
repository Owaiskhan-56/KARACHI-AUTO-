
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./Components/layout/Layout";
import ProtectedRoute from "./Components/common/ProtectedRoute";

const Home = lazy(() => import("./Pages/Home"));
const About = lazy(() => import("./Pages/About"));
const Products = lazy(() => import("./Pages/Products"));
const ProductDetails = lazy(() => import("./Pages/ProductDetails"));
const Cart = lazy(() => import("./Pages/Cart"));
const Checkout = lazy(() => import("./Pages/Checkout"));
const Wishlist = lazy(() => import("./Pages/Wishlist"));
const Profile = lazy(() => import("./Pages/Profile"));
const MyOrders = lazy(() => import("./Pages/MyOrders"));
const OrderDetails = lazy(() => import("./Pages/OrderDetails"));
const OrderSuccess = lazy(() => import("./Pages/OrderSuccess"));
const SignInPage = lazy(() => import("./Pages/SignInPage"));
const SignUpPage = lazy(() => import("./Pages/SignUpPage"));
const NotFound = lazy(() => import("./Pages/NotFound"));

const PageLoader = () => (
  <div className="flex min-h-[40vh] items-center justify-center bg-[#08090b] text-yellow-400">
    Loading...
  </div>
);

const App = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Layout />}>

          {/* Public Pages */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetails />} />

          {/* Authentication */}
          <Route path="sign-in/*" element={<SignInPage />} />
          <Route path="sign-up/*" element={<SignUpPage />} />

          {/* Protected Pages */}
          <Route element={<ProtectedRoute />}>
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="profile" element={<Profile />} />
            <Route path="my-orders" element={<MyOrders />} />
            <Route path="orders/:id" element={<OrderDetails />} />
            <Route path="order-success" element={<OrderSuccess />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />

        </Route>
      </Routes>
    </Suspense>
  );
};

export default App;
