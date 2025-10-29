import React from "react";
import BlogCard from "../../Components/Card/BlogCard.jsx";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  useTheme,
} from "@mui/material";

import img1 from "../../assets/Blog/Blog 1.png";
import img2 from "../../assets/Blog/Blog 2.png";
import img3 from "../../assets/Blog/Blog 3.png";
import img4 from "../../assets/Blog/Blog 4.png";
import img5 from "../../assets/Blog/Blog 5.png";
import img6 from "../../assets/Blog/Blog 6.png";

const blogData = [
  {
    id: 1,
    name: "10 benefits of Doing a Detox",
    desc: "Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim.",
    image: img1,
    author: "Admin",
    date: "Sep 18, 2025",
    comments: "Commnets",
  },
  {
    id: 2,
    name: "Fresh Snacks Morning",
    desc: "Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim.",
    image: img2,
    author: "Admin",
    date: "Sep 18, 2025",
    comments: "Commnets",
  },
  {
    id: 3,
    name: "10 Reasons You'll Love Us",
    desc: "Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim.",
    image: img3,
    author: "Admin",
    date: "Sep 18, 2025",
    comments: "Commnets",
  },
  {
    id: 4,
    name: "New Restaurent in Delhi",
    desc: "Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim.",
    image: img4,
    author: "Admin",
    date: "Sep 18, 2025",
    comments: "Commnets",
  },
  {
    id: 5,
    name: "Fresh Paneer Veg",
    desc: "Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim.",
    image: img5,
    author: "Admin",
    date: "Sep 18, 2025",
    comments: "Commnets",
  },
  {
    id: 6,
    name: "We Have Perfect Dish",
    desc: "Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim.",
    image: img6,
    author: "Admin",
    date: "Sep 18, 2025",
    comments: "Commnets",
  },
];

export default function Blog() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
      }}
    >
      <Container
        sx={{
          mx: "auto",
          maxWidth: "1200px",
        }}
      >
        <Box textAlign="center" mb={5} sx={{ mt: "100px", mb: "80px" }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Latest News & Blogs
          </Typography>
          <Typography
            variant="body1"
            maxWidth="600px"
            mx="auto"
            mb={3}
            color="text.primary"
          >
            Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc
            varius. Facilisis eget cras sit semper sit enim.
          </Typography>
        </Box>
      </Container>

      <Container>
        <Box sx={{ flexGrow: 1, p: 3 }}>
          <Grid container spacing={4}>
            {blogData.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <BlogCard value={item} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
