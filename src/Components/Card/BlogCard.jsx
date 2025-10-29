import React from "react";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CommentIcon from "@mui/icons-material/Comment";

import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";

export default function BlogCard({ value }) {
  return (
    <Card
      sx={{
        maxWidth: 345,
        borderRadius: 3,
        boxShadow: 4,
        background: "#121A1D",
        color: "#fff",
        "&:hover": {
          boxShadow: 8,
          transform: "scale(1.03)",
          transition: "0.3s",
        },
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={value.image}
        alt={value.name}
      />

      <CardContent>
        
        <Box display="flex" alignItems="center" mb={1} flexWrap="wrap">
          <Box display="flex" alignItems="center" mr={2}>
            <PersonIcon fontSize="small" sx={{ mr: 0.5, color: "#D68240" }} />
            <Typography variant="caption">{value.author}</Typography>
          </Box>
          <Box display="flex" alignItems="center" mr={2}>
            <CalendarMonthIcon fontSize="small" sx={{ mr: 0.5, color: "#D68240" }} />
            <Typography variant="caption">{value.date}</Typography>
          </Box>
          <Box display="flex" alignItems="center">
            <CommentIcon fontSize="small" sx={{ mr: 0.5, color: "#D68240" }} />
            <Typography variant="caption">{value.comments}</Typography>
          </Box>
        </Box>

      
        <Typography variant="h6" gutterBottom
        sx={{fontWeight:"bold", fontFamily: "'Poppins', sans-serif", }}>
          {value.name}
        </Typography>

        
        <Typography
          variant="body2"
          color="text.secondary"
          gutterBottom
          sx={{ color: "#ccc",fontFamily: "'Poppins', sans-serif", }}
        >
          {value.desc}
        </Typography>

                <Button
          component={Link}
          to={`/blog/${value.id}`}
          variant="contained"
          color="primary"
          size="small"
          sx={{
            mt: 1,
            fontFamily: "'Poppins', sans-serif",
            fontSize: "0.9rem",
            px: "1.1rem",
            py: "0.5rem",
            borderRadius: 1,
          }}
        >
          Read More
        </Button>
      </CardContent>
    </Card>
  );
}
