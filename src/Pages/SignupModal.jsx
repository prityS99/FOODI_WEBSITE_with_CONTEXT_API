import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { toast } from "sonner";
import {
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Stack,
  IconButton,
  Link,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import CloseIcon from "@mui/icons-material/Close";
import SignupImg from "../assets/Login/Login img.png"; 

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
      "& .MuiFilledInput-root": { backgroundColor: "#0a1316" },
      "& .MuiInputBase-input": { color: "white" },
      "& .MuiFormHelperText-root": {
        color: "#f44336",
        marginLeft: 0,
      },
      marginBottom: "4px",
    }}
    error={!!props.error}
    helperText={props.helperText}
    {...props}
  />
);

const SignupModal = ({ handleClose, onSwitchToLogin }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    // try {
    //   const res = await fetch("http://localhost:5000/users", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(data),
    //   });
    //   if (!res.ok) throw new Error("Signup failed");
    //   const result = await res.json();
    //   console.log("Signup result:", result);

    //   Cookies.set("authToken", result.token || "fake_token", {
    //     expires: 2,

    //     sameSite: "strict",
    //   });
    //   Cookies.set("userEmail", result.email, { expires: 2 });

    //   toast.success("Account Created Succesfully");
    //   handleClose();
    // } catch (err) {
    //   toast.error("Signup failed. Please try again.");
    // }
      signup(data, onSwitchToLogin, handleClose);
  };

  return (
    <Box
      sx={{
        display: "flex",
        backgroundColor: "#192428",
        borderRadius: "8px",
        overflow: "hidden",
        width: "62rem",
        position: "relative",
        outline: "none",
      }}
    >
      <IconButton
        sx={{
          position: "absolute",
          top: 16,
          right: 16,
          backgroundColor: "#d9832e",
          color: "white",
          "&:hover": { backgroundColor: "#b86e26" },
          zIndex: 1,
        }}
        aria-label="close"
        onClick={handleClose}
      >
        <CloseIcon />
      </IconButton>

      <Box
        sx={{
          width: { xs: "0%", md: "40%" },
          backgroundImage: `url(${SignupImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: { xs: "none", md: "block" },
        }}
      />

      <Box sx={{ flexGrow: 1, p: { xs: 4, md: 6 }, color: "white" }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2}>
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              Name:
            </Typography>
            <StyledTextField
              {...register("name", { required: "Name is required" })}
              error={errors.name}
              helperText={errors.name?.message}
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
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              })}
              error={errors.email}
              helperText={errors.email?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon sx={{ color: "grey.500" }} />
                  </InputAdornment>
                ),
              }}
            />

            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              Password:
            </Typography>
            <StyledTextField
              type="password"
              {...register("password", { required: "Password is required" })}
              error={errors.password}
              helperText={errors.password?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon sx={{ color: "grey.500" }} />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#d68240",
                color: "white",
                fontWeight: "bold",
                py: 1,
                px: 4,
                borderRadius: "4px",
                mt: 2,
              }}
            >
              SIGN UP
            </Button>
          </Stack>
        </form>

        <Box sx={{ display: "flex", justifyContent: "center", mt: 3, gap: 1 }}>
          <Typography variant="body2">Already have an account?</Typography>
          <Link
            component="button"
            variant="body2"
            onClick={onSwitchToLogin}
            sx={{
              color: "#d68240",
              cursor: "pointer",
              fontWeight: "bold",
              textDecoration: "underline",
            }}
          >
            Login
          </Link>
        </Box>
      </Box>
    </Box>
  );
};

export default SignupModal;
