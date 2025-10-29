import React, { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Wrapper from "../Layout/Wrapper";
import Home from "../Pages/Home/Home";
import Menu from "../Pages/Menu.jsx";
import Chef from "../Pages/Cheff.jsx";
import Blog from "../Pages/Blog.jsx";
import ContactUs from "../Pages/ContactUs.jsx";
// import AddtoCart from "../Pages/AddtoCart.jsx";
const AddtoCart = lazy(()=> import ('../Pages/AddtoCart.jsx'));
// import WishlistPage from "../Pages/AddtoCart/WishlistPage.jsx";
const   WishList = lazy(()=> import("../Pages/WishList.jsx"))
import ProtectedRoute from "../Layout/ProtectedRoute.jsx";
import DynamicLoading from "../Components/DynamicLoading.jsx";


// --- ADMIN --- //
import Admin from "../Pages/Admin";
import WrapperAdmin from "../Pages/Admin/WrapperAdmin.jsx";
import Dashboard from "../Pages/Admin/Dashboard.jsx";
import AddProduct from "../Pages/Admin/AddProducts.jsx";
import Products from "../Pages/Admin/Products.jsx";
import ErrorBoundery from "../Components/ErrorBoundary.jsx";




const Router = createBrowserRouter([

  {
    path: "/",
    element: <Wrapper />,
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "ourMenu", element: <Menu /> },
      { path: "ourChef", element: <Chef /> },
      { path: "ourBlog", element: <Blog /> },
      { path: "contactUs", element: <ContactUs /> },
    ],
  },
 {
    path: "",
    element: <ProtectedRoute />,
    children: [
      {
        path: "/cart",
        element: (
          <Suspense fallback={<DynamicLoading />}>
            <AddtoCart />
          </Suspense>
        ),
      },
      {
        path: "/wishlist",
        element: (
          <Suspense fallback={<DynamicLoading />}>
            <WishList />
          </Suspense>
        ),
      },
    ],
  },
  
  {
    path: "/admin",
    element: <ProtectedRoute />, 
    children: [
      {
        path: "",
        element: <WrapperAdmin />,
        children: [
          {
            path: "dashboard",
            element: <Dashboard />,
            // errorElement: <ErrorBoundery />,
          },
          { path: "product", element: <Products /> },
          { path: "add-product", element: <AddProduct /> },
          
        ],
      },
    ],
  },
]);

export default Router;
