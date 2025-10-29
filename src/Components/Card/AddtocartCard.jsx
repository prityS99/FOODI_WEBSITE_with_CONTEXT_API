import React, { useContext } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Container,
  IconButton,
  Paper
} from "@mui/material";
import CancelTwoToneIcon from "@mui/icons-material/CancelTwoTone";
import AddTwoToneIcon from "@mui/icons-material/AddTwoTone";
import RemoveTwoToneIcon from "@mui/icons-material/RemoveTwoTone";
import CartContext from "../../Components/Hooks/Context/Cart/CartContext.jsx";

export default function AddtocartCard({ item }) {
  const { removeCart, increaseQty, decreaseQty } = useContext(CartContext);

  return (
    <Container>
      <Card
        sx={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "#121A1D",
          border: "1px solid #223137",
          borderRadius: 2,
          boxShadow: 3,
          p: 2,
          maxWidth: 500,
          minHeight: 160,
          color: "#fff",
          position: "relative",
        }}
      >
      
        <IconButton
          onClick={() => removeCart(item.id)}
          sx={{
            alignSelf: "flex-start",
            color: "#fff",
            position: "absolute",
            top: 8,
            left: 8,
          }}
        >
          <CancelTwoToneIcon />
        </IconButton>

        
        <Typography
          variant="h9"
          sx={{
            position: "absolute",
            top: 12,
            right: 22,
            color: "#f7b94b",
          }}
        >
          ₹{item.price}
        </Typography>

        
        <CardMedia
          component="img"
          image={item.img}
          alt={item.name}
          sx={{
            width: 100,
            height: 100,
            objectFit: "cover",
            mr: 2,
            borderRadius: 1,
          }}
        />

        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            {item.title}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
            <Paper
              elevation={0}
              sx={{
                px: 1.5,
                py: 0.5,
                display: "flex",
                alignItems: "center",
                background: "#223137",
              }}
            >
              <IconButton
                size="small"
                onClick={() => decreaseQty(item.id)}
                sx={{ color: "#fff" }}
              >
                <RemoveTwoToneIcon sx={{ fontSize: 20 }} />
              </IconButton>
              <Typography sx={{ px: 1 }}>{item.quantity}</Typography>
              <IconButton
                size="small"
                onClick={() => increaseQty(item.id)}
                sx={{ color: "#fff" }}
              >
                <AddTwoToneIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Paper>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
