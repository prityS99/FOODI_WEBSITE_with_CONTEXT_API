import React from "react";
import CheffCard from "../../Components/Card/CheffCard";
import { Box, Container, Typography, Button, Grid } from "@mui/material";
import { useTheme } from "@emotion/react";

import img1 from "../../assets/Chef/cheff 1.png";
import img2 from "../../assets/Chef/cheff 2.png";
import img3 from "../../assets/Chef/cheff 3.png";
import img4 from "../../assets/Chef/cheff 4.png";
import img5 from "../../assets/Chef/cheff 5.png";
import img6 from "../../assets/Chef/cheff 6.png";
import img7 from "../../assets/Chef/cheff 7.png";
import img8 from "../../assets/Chef/cheff 8.png";
import img9 from "../../assets/Chef/cheff 9.png";
import img10 from "../../assets/Chef/cheff 10.png";
import img11 from "../../assets/Chef/cheff 11.png";
import img12 from "../../assets/Chef/cheff 12.png";

const chefData = [
  {
    id: 1,
    name: "Mohin Raina",
    desc: "Master Chef",
    image: img1,
  },
  {
    id: 2,
    name: "Manisha Agarwal",
    desc: "Senior Chef",
    image: img2,
  },
  {
    id: 3,
    name: "Mohin Raina",
    desc: "Master Chef",
    image: img3,
  },
  {
    id: 4,
    name: "Mohin Raina",
    desc: "Senior Chef",
    image: img4,
  },
  {
    id: 5,
    name: "Julia Relly",
    desc: "Master Chef",
    image: img5,
  },
  {
    id: 6,
    name: "Garima Shaw",
    desc: "Master Chef",
    image: img6,
  },
  {
    id: 7,
    name: "Mohini Desai",
    desc: "Master Chef",
    image: img7,
  },
  {
    id: 8,
    name: "Taylor Swift",
    desc: "Master Chef",
    image: img8,
  },
  {
    id: 9,
    name: "Dinesh Patil",
    desc: "Master Chef",
    image: img9,
  },
  {
    id: 10,
    name: "Tuhin Saha",
    desc: "Master Chef",
    image: img10,
  },
  {
    id: 11,
    name: "Taylor Swift",
    desc: "Master Chef",
    image: img11,
  },
  {
    id: 12,
    name: "Ashima Sarkar",
    desc: "Master Chef",
    image: img12,
  },
];

export default function OurChef() {
  const theme = useTheme();
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.default,
        color: (theme) => theme.palette.text.primary,
      }}
    >
      <Container sx={{ maxWidth: "1200px" }}>
        <Box
          textAlign="center"
          mb={5}
          sx={{ marginTop: "100px", marginBottom: "80px" }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Our Chef
          </Typography>
          <Typography
            variant="body1"
            maxWidth="600px"
            mx="auto"
            mb={3}
            color="text.primary"
            sx={{ marginBottom: "30px" }}
          >
            Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc
            varius. Facilisis eget cras sit semper sit enim.
          </Typography>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-evenly",
              alignItems: "center",
              margin: "auto",
              width: "40%",
            }}
          ></div>
        </Box>
      </Container>

      <Container>
        <Box sx={{ flexGrow: 1, p: 3 }}>
          <Grid container spacing={4}>
            {chefData.map((item) => (
              <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <CheffCard value={item} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
