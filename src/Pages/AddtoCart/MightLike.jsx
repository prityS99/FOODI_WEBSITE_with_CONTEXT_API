import Addto1 from "../../assets/Addtocart/Addto 1.png";
import Addto2 from "../../assets/Addtocart/Addto 2.png";
import Addto3 from "../../assets/Addtocart/Addto 3.png";

import { Box, Container, Grid, Paper, Typography } from "@mui/material";
import MenuCard from "../../Components/Card/MenuCard";
import { useState } from "react";

const initialData = [
  {
    id: 1,
    img: Addto1,
    title: "Classic One",
    rating: 4,
    price: 450,
    desc: "Lorem ipsum is the simply dummy text of the printing and",
  },
  {
    id: 2,
    img: Addto2,
    title: "Classic One",
    rating: 3.5,
    price: 550,
    desc: "Lorem ipsum is the simply dummy text of the printing and",
  },
  {
    id: 3,
    img: Addto3,
    title: "Classic One",
    rating: 3,
    price: 650,
    desc: "Lorem ipsum is the simply dummy text of the printing and",
  },
];

const MightLike = () => {
  const [cardData, setCardData] = useState(initialData);
  return (
    <Box sx={{ backgroundColor: "#0A1316" }}>
      <Container>
        <Typography variant="h2" p={3}>
          You Might Also Like
        </Typography>
        <Box sx={{ flexGrow: 1, p: 3 }}>
          <Grid container spacing={3}>
            {cardData.map((card) => (
              <Grid item xs={12} sm={6} md={4} key={card.id}>
                <Paper
                  elevation={1}
                  sx={{ height: "100%", backgroundColor: "#121A1D" }}
                >
                  <MenuCard value={card} />
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};
export default MightLike;
