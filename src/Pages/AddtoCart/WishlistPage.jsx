import React, { useContext } from "react";
import { Container, Box, Typography } from "@mui/material";
import WishlistContext from "../../Components/Hooks/Context/WishList/WishlistContext";
import MenuCard from "../../Components/Card/MenuCard";

export default function WishlistPage() {
  const { wishlist } = useContext(WishlistContext);

  return (
    <>
      <Container sx={{ width: "1200px" }}>
        <Box
          extAlign="center"
          mb={5}
          sx={{ marginTop: "100px", marginBottom: "80px" }}
        >
          <Typography variant="h3" color="#f18242ff" fontWeight="bold" gutterBottom textAlign="center">My Wishlist</Typography>
          {wishlist.length === 0 ? (
            
          <Typography variant="h6" textAlign="center">
    No items in wishlist
          </Typography>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              {wishlist.map((item) => (
                <MenuCard key={item.id} value={item} />
              ))}
            </div>
          )}
        </Box>
      </Container>
      ;
    </>
  );
}
