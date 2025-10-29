import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useContext, useEffect, useMemo, useState } from "react";
import MenuCard from "../../Components/Card/MenuCard";
import ProductContext from "../../Components/Hooks/Context/product/ProductProvider";

const CATEGORY_OPTIONS = [
  "Indian",
  "Mexican",
  "Italian",
  "Chinese",
  "Japanese",
  "American",
  "Thai",
  "French",
];

const DeliciousMenus = () => {
  const { products, getProducts } = useContext(ProductContext);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    getProducts();
  }, []);

  const categories = ["All", ...CATEGORY_OPTIONS];

  const filteredProducts = useMemo(() => {
    const valid = products?.filter(
      (p) => p.publish === true || p.publish === "true"
    );
    if (selectedCategory === "All") return valid;
    return valid.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <Box sx={{ backgroundColor: "#0A1316", color: "white", py: 10 }}>
      <Container sx={{ textAlign: "center", mb: 5 }}>
        <Typography variant="h2" sx={{ color: "#D68240", fontWeight: "bold" }}>
          Our Delicious Menu
        </Typography>
        <Typography variant="body1" sx={{ mt: 2, color: "#A0A0A0" }}>
          Explore our collection of global cuisines — crafted with passion,
          tradition, and flavor that speaks to the heart.
        </Typography>
      </Container>

      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 6 }}>
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={selectedCategory === cat ? "contained" : "outlined"}
            color="warning"
            sx={{
              borderRadius: "18px",
              borderColor: "#D68240",
              color: selectedCategory === cat ? "#fff" : "#D68240",
              backgroundColor: selectedCategory === cat ? "#D68240" : "transparent",
              px: 1,
              "&:hover": {
                backgroundColor: "#D68240",
                color: "#fff",
              },
            }}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </Stack>

      <Container>
        <Grid container spacing={3}>
          {filteredProducts?.length > 0 ? (
            filteredProducts.map((card) => (
              <Grid item xs={12} sm={6} md={4} key={card.id}>
                <Paper
                  elevation={3}
                  sx={{
                    height: "100%",
                    backgroundColor: "#121A1D",
                    borderRadius: "15px",
                    p: 1,
                  }}
                >
                  <MenuCard card={card} />
                </Paper>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Typography align="center" color="#A0A0A0" sx={{ py: 5 }}>
                {selectedCategory === "All"
                  ? "No dishes are available at the moment."
                  : `No dishes found under ${selectedCategory}.`}
              </Typography>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
};

export default DeliciousMenus;




// import {
//   Box,
//   Button,
//   Container,
//   Grid,
//   Paper,
//   Stack,
//   Typography,
// } from "@mui/material";
// import MenuCard from "../../Components/Card/MenuCard";
// import { useContext, useEffect, useMemo, useState } from "react";
// import ProductContext from "../../Components/Hooks/Context/product/ProductProvider";


// const CATEGORY_OPTIONS = [
//   "Indian",
//   "Mexican",
//   "Italian",
//   "Chinese",
//   "Japanese",
//   "American",
//   "Thai",
//   "French",
// ];

// const DeliciousMenu = () => {
//   const { products, getProducts,} = useContext(ProductContext);
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   useEffect(() => {
//     getProducts();
//   }, []);

//   const categories = ["All", ...CATEGORY_OPTIONS];

//   const filteredProducts = useMemo(() => {
//     let filtered = products.filter((p) => p.publish === true || p.publish === "true");
//     if (selectedCategory === "All") return filtered;
//     return filtered.filter((p) => p.category === selectedCategory);
//   }, [products, selectedCategory]);

//   return (
//     <>
//       <Box sx={{ backgroundColor: "#0A1316" }}>
//         <Container
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             flexDirection: "column",
//             padding: 10,
//             flexWrap: "wrap",
//             textAlign: "center",
//           }}
//         >
//           <Typography variant="h2">Our Declicious Menu</Typography>
//           <br />
//           <Container>
//             <Typography>
//               Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum
//               libero at quibusdam quod eos et, deserunt maiores possimus quas,
//               nostrum cumque reprehenderit placeat eveniet, architecto dolor
//               laboriosam velit repellat soluta.
//             </Typography>
//           </Container>
//         </Container>

//         <Box>
//           <Stack direction="row" spacing={1} justifyContent="center">
//             {categories.map((cat) => (
//               <Button
//                 key={cat}
//                 color={selectedCategory === cat ? "primary" : "containedSecondary"}
//                 variant={selectedCategory === cat ? "contained" : "outlined"}
//                 onClick={() => setSelectedCategory(cat)}
//               >
//                 {cat}
//               </Button>
//             ))}
//           </Stack>
//         </Box>

//         <Container>
//           <Box sx={{ flexGrow: 1, p: 3 }}>
//             <Grid container spacing={3}>
//               {filteredProducts.length > 0 ? (
//                 filteredProducts.map((card) => (
//                   <Grid item xs={4} key={card.id}>
//                     <Paper
//                       elevation={3}
//                       sx={{ height: "100%", backgroundColor: "#121A1D" }}
//                     >
//                       <MenuCard card={card} />
//                     </Paper>
//                   </Grid>
//                 ))
//               ) : (
//                 <Grid item xs={12}>
//                   <Typography align="center" color="text.secondary">
//                     {selectedCategory === "All"
//                       ? "No products available."
//                       : "No products found for this category."}
//                   </Typography>
//                 </Grid>
//               )}
//             </Grid>
//           </Box>
//         </Container>
//       </Box>
//     </>
//   );
// };

// export default DeliciousMenu;