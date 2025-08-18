import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const HomeNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={scrolled ? 4 : 0}
      sx={{
        transition: "0.3s",
        backgroundColor: scrolled ? "white" : "transparent",
        color: scrolled ? "black" : "white",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            fontWeight: "bold",
            textDecoration: "none",
            color: "inherit",
            "&:hover": {
              opacity: 0.8
            }
          }}
        >
          ReserveHQ
        </Typography>
        <Box>
          <Button
            component={Link}
            to="/"
            sx={{ color: "inherit", fontWeight: "bold" }}
          >
            Home
          </Button>
          <Button
            component={Link}
            to="/about"
            sx={{ color: "inherit", fontWeight: "bold" }}
          >
            About
          </Button>
          <Button
            component={Link}
            to="/contact"
            sx={{ color: "inherit", fontWeight: "bold" }}
          >
            Contact
          </Button>
          <Button
            component={Link}
            to="/login"
            sx={{
              ml: 2,
              borderRadius: "20px",
              px: 3,
              fontWeight: "bold",
              backgroundColor: scrolled ? "primary.main" : "white",
              color: scrolled ? "white" : "primary.main",
              "&:hover": {
                backgroundColor: scrolled ? "primary.dark" : "grey.200",
              },
            }}
          >
            Login
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default HomeNavbar;
