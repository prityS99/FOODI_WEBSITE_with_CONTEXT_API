

import {
  Box,
  Container,
  Typography,
  Divider,
  InputBase,
  Button,
} from "@mui/material";
import img1 from '../../assets/Menubar/Card - 1/img 1.png';
import img2 from '../../assets/Menubar/Card - 1/img 2.png';
import img3 from '../../assets/Menubar/Card - 1/img 3.png';
import AddtocartCard from "../../Components/Card/AddtocartCard";
import { useContext } from "react";
import CartContext from "../../Components/Hooks/Context/Cart/CartContext";

const addtocartItems = [
  {
    id: 1,
    title: "Delicious Chicken",
    price: "Rs.250",
    img: img1,
    quantity: 2,
  },
  {
    id: 2,
    title: "Spicy South",
    price: "Rs.135",
    img: img2,
    quantity: 4,
  },
  {
    id: 3,
    title: "Hot Burger",
    price: "Rs.175",
    img: img3,
    quantity: 2,
  },
];

const OrderSummary = () => {
  const {cart} = useContext (CartContext)
  console.log("cart", cart);
  
   const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <>
      <Container
        sx={{
          maxWidth:"lg",
          display: "flex",
          justifyContent: "center",
          alignContent: "center",
          borderRadius: "50px"
        }}
      >
    
        <Container sx={{ py: 1, width: "35.80rem" }}>
          {addtocartItems.map((item) => {
            return <AddtocartCard item={item} />;
          })}
        </Container>

        
       
        <Box
          sx={{
            maxWidth: 350,
            mx: "auto",
            p: 3,
            color: "#fff",
            mt: 4,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
            Order Summery
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography>Item</Typography>
            <Typography>8</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography>Subtotal</Typography>
            <Typography sx={{ color: "#f7b94b" }}>Rs,1390.00</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography>Shipping</Typography>
            <Typography sx={{ color: "#f7b94b" }}>Rs, 0.00</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography>Tax</Typography>
            <Typography sx={{ color: "#f7b94b" }}>Rs, 0.00</Typography>
          </Box>

          <Divider sx={{ borderColor: "#434743", mt: 1, mb: 1 }} />

          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography>Total</Typography>
            <Typography sx={{ color: "#f7b94b", fontWeight: "bold" }}>
              Rs, 1390.00
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <InputBase
              sx={{
                flex: 1,
                border: "1px solid #f7b94b",
                borderRadius: "8px",
                px: 2,
                py: 1,
                color: "#fff",
                background: "transparent",
                mr: 2,
              }}
              placeholder="Coupon Code"
              f
            />
            <Button variant="contained" sx={{ color: "whitesmoke" }}>
              APPLY
            </Button>
          </Box>

          <Typography variant="body2" sx={{ mb: 3 }}>
            Free Delivery above Rs. 500
          </Typography>

          <Button variant="contained" sx={{ color: "whitesmoke" }}>
            PROCEED TO CHECKOUT
          </Button>
        </Box>
      </Container>
   
    </>
  );
};

export default OrderSummary;