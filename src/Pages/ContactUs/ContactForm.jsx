import React from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Stack,
  IconButton,
  Container,
} from "@mui/material";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import BookOutlinedIcon from "@mui/icons-material/BookOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const StyledTextField = (props) => (
  <TextField
    fullWidth
    variant="filled"
    InputProps={{
      disableUnderline: true,
      sx: {
        borderRadius: "4px",
        backgroundColor: "#0a1316",
        "&.Mui-focused": { backgroundColor: "#0a1316" },
        "&:hover": { backgroundColor: "#0a1316" },
      },
      ...props.InputProps,
    }}
    sx={{
      "& .MuiFilledInput-root": {
        backgroundColor: "#0a1316",
      },
      "& .MuiInputBase-input": { color: "white" },
      marginBottom: "16px",
    }}
    {...props}
  />
);

const ContactForm = ({ handleClose }) => {
  return (
    <Box>
      <Container>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            backgroundColor: "#192428",
            borderRadius: "8px",
            overflow: "hidden",
            maxWidth: "100%",
            width: { xs: "100%", sm: "90%", md: "62rem" },
            margin: "auto",
          }}
        >
          {/* ------ LEFT SECTION -------  */}
          <Box
            sx={{
              flexGrow: 1,
              p: { xs: 4, md: 6 },
              color: "white",
              width: { xs: "100%", md: "60%" },
            }}
          >
            <Typography variant="h5" fontWeight={"bold"}>
              Get In Touch
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Your email address will not be published. Required fields are
              marked.
            </Typography>

            <Stack spacing={2}>
              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                Your Name:
              </Typography>
              <StyledTextField
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineOutlinedIcon sx={{ color: "grey.500" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                Email:
              </Typography>
              <StyledTextField
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon sx={{ color: "grey.500" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                Subject:
              </Typography>
              <StyledTextField
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BookOutlinedIcon sx={{ color: "grey.500" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                Message:
              </Typography>
              <StyledTextField
                multiline
                rows={4}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EditOutlinedIcon sx={{ color: "grey.500" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#d9832e",
                  "&:hover": { backgroundColor: "#b86e26" },
                  width: "fit-content",
                }}
              >
                Send
              </Button>
            </Stack>
          </Box>

          {/* -------- RIGHT SECTION ------ */}

          <Box
            sx={{
              width: { xs: "100%", md: "40%" },
              p: { xs: 4, md: 6 },
              color: "white",
              backgroundColor: "#141d21",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)", // ← added shadow
              borderRadius: { xs: "8px 8px 0 0", md: "8px 0 0 8px" },
            }}
          >
            <Typography variant="h6" gutterBottom>
              Address
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              123, Park Street, Kolkata, India
            </Typography>

            <Typography variant="h6" gutterBottom>
              Contact
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Email: contact@foodieApp.com <br />
              Phone: +91 123456789
            </Typography>
            <Typography variant="h6" gutterBottom>
              Opening Hours
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Monday - Friday : 9.00Am - 10.00Pm <br />
              Saturday - sunday : 9.00Am - 7.00PM
            </Typography>
            <Typography variant="h6" gutterBottom>
              Stay Connected
            </Typography>
            <Stack direction="row" spacing={2}>
              <IconButton sx={{ color: "#fff" }} component="a" href="#">
                <FacebookIcon />
              </IconButton>
              <IconButton sx={{ color: "#fff" }} component="a" href="#">
                <TwitterIcon />
              </IconButton>
              <IconButton sx={{ color: "#fff" }} component="a" href="#">
                <InstagramIcon />
              </IconButton>
              <IconButton sx={{ color: "#fff" }} component="a" href="#">
                <LinkedInIcon />
              </IconButton>
            </Stack>
          </Box>
        </Box>
      </Container>

      {/* -------- MAP ------ */}

      <Box
        sx={{
          mt: 4,
          width: { xs: "100%", sm: "90%", md: "62rem" },
          margin: "auto",
          height: { xs: "300px", md: "400px" },
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <MapContainer
          center={[22.5726, 88.3639]}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[22.5726, 88.3639]}>
            <Popup>We’re here!</Popup>
          </Marker>
        </MapContainer>
      </Box>

    
    </Box>
  );
};

export default ContactForm;
