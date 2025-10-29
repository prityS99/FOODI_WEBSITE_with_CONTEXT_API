import { useContext, useState } from "react";
import {
  Box,
  Toolbar,
  Button,
  IconButton,
  Link,
  Modal,
  Badge,
  Container,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import Basket from "../assets/Navbar/Basket.png";
import Logo from "../assets/Navbar/Logo.svg";
import { useNavigate } from "react-router-dom";
import LoginModal from "../Pages/LoginModal";
import CartContext from "../Components/Hooks/Context/Cart/CartContext";
import Wishlistcontext from "../Components/Hooks/Context/WishList/WishlistContext";
import AuthContext from "../Components/Hooks/Context/Auth/CreateAuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const [openLogin, setOpenLogin] = useState(false);

  const handleOpenLogin = () => setOpenLogin(true);
  const handleCloseLogin = () => setOpenLogin(false);

  const { cart } = useContext(CartContext);
  const { favourite } = useContext(Wishlistcontext);
  const { user, logout } = useContext(AuthContext);

  const menuItems = [
    { name: "Home", link: "/home" },
    { name: "Menu", link: "/ourMenu" },
    { name: "About Us", link: "/about" },
    { name: "Chef", link: "/ourChef" },
    { name: "Blog", link: "/ourBlog" },
    { name: "Contact", link: "/contactUs" },
  ];

  // Admin email(s)
  const adminEmails = ["prity@admin.com"];

  return (
    <Container>
      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 1100,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1200px",
          mx: "auto",
          px: "1.5rem",
          py: "0.5rem",
          mt: "0.5rem",
          mb: "0.5rem",
          borderRadius: "1rem",
          fontFamily: "'Poppins', sans-serif",
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
          flexWrap: "wrap",
        }}
      >
        {/* Logo */}
        <IconButton onClick={() => navigate("/")}>
          <img
            src={Logo}
            alt="logo"
            style={{
              padding: "0.5rem",
              borderRadius: "0.5rem",
            }}
          />
        </IconButton>

        {/* Desktop Menu */}
        <Toolbar
          sx={{
            display: { xs: "none", md: "flex" },
            justifyContent: "center",
          }}
        >
          <Box sx={{ display: "flex", gap: "1.5rem" }}>
            {menuItems.map((item, idx) => (
              <Link
                key={idx}
                underline="none"
                onClick={() => navigate(item.link)}
                sx={{
                  position: "relative",
                  color: "white",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  padding: "0.3rem 0",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    width: "0%",
                    height: "2px",
                    backgroundColor: "orange",
                    transition: "width 0.4s ease",
                  },
                  "&:hover::after": {
                    width: "100%",
                  },
                }}
              >
                {item.name}
              </Link>
            ))}
          </Box>
        </Toolbar>

        {/* Icons & Buttons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Wishlist */}
          <IconButton
            onClick={() => (user ? navigate("/wishlist") : handleOpenLogin())}
            aria-label="wishlist"
          >
            <Badge badgeContent={user ? favourite?.length : 0} color="secondary">
              <FavoriteBorderIcon sx={{ color: "white" }} />
            </Badge>
          </IconButton>

          {/* Cart */}
          <IconButton
            onClick={() => (user ? navigate("/cart") : handleOpenLogin())}
            aria-label="cart"
          >
            <Badge badgeContent={user ? cart?.length : 0} color="secondary">
              <Box
                component="img"
                src={Basket}
                alt="Cart"
                sx={{ width: "1.2rem", height: "1.2rem" }}
              />
            </Badge>
          </IconButton>

          {/* Login / Logout */}
          {!user ? (
            <Button
              color="primary"
              variant="contained"
              onClick={handleOpenLogin}
              sx={{ fontWeight: "bold" }}
            >
              LOGIN
            </Button>
          ) : (
            <Button
              color="primary"
              variant="contained"
              onClick={logout}
              sx={{ fontWeight: "bold" }}
            >
              LOGOUT
            </Button>
          )}

          {/* Admin Button */}
          {user && adminEmails.includes(user.email.toLowerCase()) && (
            <Button
              color="primary"
              variant="contained"
              onClick={() => navigate("/admin/dashboard")}
              sx={{ fontWeight: "bold" }}
            >
              ADMIN
            </Button>
          )}
        </Box>

        {/* Login Modal */}
        <Modal
          open={openLogin}
          onClose={handleCloseLogin}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box>
            <LoginModal handleClose={handleCloseLogin} />
          </Box>
        </Modal>
      </Box>
    </Container>
  );
};

export default Navbar;

