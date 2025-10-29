// App.jsx
import React from "react";
import { RouterProvider } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Toaster } from "sonner";
import "leaflet/dist/leaflet.css";
import theme from "./Theme/Theme";
import { ProductProvider } from "./Components/Hooks/Context/product/ProductProvider";
import { CartProvider } from "./Components/Hooks/Context/Cart/CartProvider";
import{ WishlistProvider } from "./Components/Hooks/Context/WishList/WishlistProvider";
import Router from "./Routes/Router";
import { AuthProvider } from "./Components/Hooks/Context/Auth/AuthProvider";

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <WishlistProvider>
          <CartProvider>
            <Toaster position="top-right" autoClose={3000} />
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <RouterProvider router={Router} />
            </ThemeProvider>
          </CartProvider>
        </WishlistProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
