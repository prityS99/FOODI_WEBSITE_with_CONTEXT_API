import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  IconButton,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";

export default function CheffCard({ value }) {
  return (
    <Card
      sx={{
        maxWidth: 338,
        borderRadius: 3,
        boxShadow: 4,
        background: "#121A1D",
        color: "#fff",
        "&:hover": {
          boxShadow: 8,
          transform: "scale(1.05)",
          transition: "0.3s",
        },
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={value.image}
        alt={value.name}
        sx={{
          width: "100%",
          height: 250,
          aspectRatio: "1 / 1",
          objectFit: "contain",
        }}
      />

      <CardContent>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {value.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {value.desc}
        </Typography>
      </CardContent>

      {/* ------- SOCIAL ICONS ------*/}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flex: "flexStart",
          gap: 2,
          pb: 2,
        }}
      >
        <IconButton
          size="medium"
          component="a"
          borderRadius="20px"
          href={value.facebook || "#"}
          sx={{
            color: "#fff",
            backgroundColor: "#2a3d44ff",
            borderRadius: "50%",
            p: 1.0,
            "&:hover": {
              backgroundColor: "#f29533ff",
            },
          }}
        >
          <FacebookIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          component="a"
          href={value.instagram || "#"}
          sx={{
            color: "#fff",
            backgroundColor: "#2a3d44ff",
            borderRadius: "50%",
            p: 1.0,
            "&:hover": {
              backgroundColor: "#f29533ff",
            },
          }}
        >
          <InstagramIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          component="a"
          href={value.linkedin || "#"}
          sx={{
            color: "#fff",
            backgroundColor: "#2a3d44ff",
            borderRadius: "50%",
            p: 1.0,
            "&:hover": {
              backgroundColor: "#f29533ff",
            },
          }}
        >
          <LinkedInIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          component="a"
          href={value.twitter || "#"}
          sx={{
            color: "#fff",
            backgroundColor: "#2a3d44ff",
            borderRadius: "50%",
            p: 1.0,
            "&:hover": {
              backgroundColor: "#f29533ff",
            },
          }}
        >
          <TwitterIcon fontSize="small" />
        </IconButton>
      </Box>
    </Card>
  );
}
