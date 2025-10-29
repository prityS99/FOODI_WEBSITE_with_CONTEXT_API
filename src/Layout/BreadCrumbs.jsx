import { Box, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const BreadCrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const capitalize = (s) =>
    typeof s === "string" && s ? s.charAt(0).toUpperCase() + s.slice(1) : "";

  return (
    <Box
      sx={{
        minHeight: { xs: "18.75rem", md: "21.25rem" },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        py: 4,
      }}
    >
      <Typography
        variant="h2"
        component="h1"
        fontWeight="bold"
        sx={{
          color: "white",
          fontSize: { xs: "2.5rem", md: "3.75rem" },
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          Home
        </Link>

        {pathnames.length > 0 &&
          pathnames.map((name, index) => {
            const routeTo = "/" + pathnames.slice(0, index + 1).join("/");
            const isLast = index === pathnames.length - 1;

            return (
              <Box component="span" key={name}>
                {" / "}
                {isLast ? (
                  <Box component="span" sx={{ color: "#FF8C00" }}>
                    {capitalize(name)}
                  </Box>
                ) : (
                  <Link
                    to={routeTo}
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                    }}
                  >
                    {capitalize(name)}
                  </Link>
                )}
              </Box>
            );
          })}
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: "grey.400",
          mt: 2,
          maxWidth: "65ch",
          lineHeight: 1.7,
        }}
      >
        Lorem ipsum dolor sit amet consectetur. Dolor sit vitae nunc varius.
        Facilisis eget cras sit enim. Turpis aliquet ac eu donec ut. Sagittis
        vestibulum at quis non massa netus.
      </Typography>
    </Box>
  );
};

export default BreadCrumb;
