import React from "react";
import OrderSummary from "./AddtoCart/OrderSummary.jsx";
import MightLike from "./AddtoCart/MightLike.jsx";
import BreadCrumb from "../Layout/BreadCrumbs";
import Navbar from "../Layout/Navbar.jsx";
import Footer from "../Layout/Footer.jsx";

const AddtoCart = () => {
  return (
    <>
      {/* <Navbar /> */}
      <BreadCrumb />
      <OrderSummary />
      <MightLike />
      {/* <Footer /> */}
    </>
  );
};

export default AddtoCart;
