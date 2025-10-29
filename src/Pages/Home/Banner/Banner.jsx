import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import React from "react";
import Slider from "react-slick";
import { Box, Typography, Button, Stack } from "@mui/material";
import slide1 from '../../../assets/Home/Banner/slide 1.png';
import slide2 from '../../../assets/Home/Banner/slide 2.jpg';
import slide3 from '../../../assets/Home/Banner/slide 3.jpg';



const Banner = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    responsive: [
      {
        breakpoint: 1200, 
        settings: { arrows: true }
      },
      {
        breakpoint: 900, 
        settings: { arrows: false }
      },
      {
        breakpoint: 600, 
        settings: { arrows: false }
      },
    ],
  };

  const slides = [
    {
      id: 1,
      img: slide1,
      text: "TASTE HAPPINESS IN EVERY BITE",
      buttonText: "Explore Now",
      buttonLink: "#explore",
    },
    {
      id: 2,
      img: slide2,
      text: "Your Journey Begins",
      buttonText: "Get Started",
      buttonLink: "#start",
    },
    {
      id: 3,
      img: slide3,
      text: "Adventure Awaits",
      buttonText: "See Menu",
      buttonLink: "#tours",
    },
  ];


  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Slider {...settings}>
        {slides.map((slide) => (
          <Box key={slide.id} sx={{ position: "relative" }}>
            {/* Slider Image */}
            <Box
              component="img"
              src={slide.img}
              alt={slide.text}
              sx={{
                width: "100%",
                height: { xs: 250, sm: 350, md: 500 },
                objectFit: "cover",
              }}
            />

            {/* Overlay Text */}
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: { xs: "5%", sm: "10%" },
                transform: "translateY(-50%)",
                bgcolor: "rgba(0,0,0,0.4)",
                px: { xs: 2, sm: 4 },
                py: { xs: 1, sm: 3 },
                borderRadius: 2,
                maxWidth: { xs: "90%", sm: "50%" },
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  color: "#fff",
                  fontSize: { xs: "1rem", sm: "1.8rem", md: "2.5rem" },
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                {slide.text}
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  variant="contained"
                  color="primary"
                  href={slide.buttonLink}
                  sx={{
                    px: 3,
                    py: 1.5,
                    fontSize: { xs: "0.7rem", sm: "1rem" },
                  }}
                >
                  {slide.buttonText}
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  href={slide.buttonLink}
                  sx={{
                    px: 3,
                    py: 1.5,
                    fontSize: { xs: "0.7rem", sm: "1rem" },
                    borderColor: "#fff",
                    color: "#fff",
                    "&:hover": {
                      borderColor: "#fff",
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  Learn More
                </Button>
              </Stack>
            </Box>
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default Banner;
