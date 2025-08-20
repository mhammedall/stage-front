import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Avatar,
  Chip,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
} from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = currentUser.role === "admin";

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        backdropFilter: "blur(20px)",
        background: "linear-gradient(90deg, rgba(30, 60, 114, 0.95) 0%, rgba(42, 82, 152, 0.95) 100%)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          px: { xs: 2, md: 6 },
          py: 1,
        }}
      >
        {/* Logo */}
        <Box
          component={Link}
          to={isAdmin ? "/admindashboard" : "/userdashboard"}
          sx={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 2,
            "&:hover": {
              cursor: "pointer",
            },
          }}
        >
          <Box sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "linear-gradient(45deg, #4facfe, #00f2fe)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 16px rgba(79, 172, 254, 0.3)",
          }}>
            <Typography variant="h6" fontWeight="bold" sx={{ color: "white" }}>
              R
            </Typography>
          </Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              color: "#ffffff",
              textShadow: "0 2px 8px rgba(0,0,0,0.3)",
              "&:hover": {
                color: "#bbdefb",
                transition: "color 0.3s ease",
              },
            }}
          >
            ReserveHQ
          </Typography>
        </Box>

        {/* Navigation - All Visible */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Button
            component={Link}
            to={isAdmin ? "/admindashboard" : "/userdashboard"}
            startIcon={<DashboardIcon />}
            sx={{
              color: "#bbdefb",
              fontWeight: "bold",
              borderRadius: 3,
              px: 3,
              py: 1,
              "&:hover": {
                color: "#ffffff",
                bgcolor: "rgba(255,255,255,0.1)",
                transform: "scale(1.05)",
              },
              transition: "all 0.2s ease",
            }}
          >
            Dashboard
          </Button>

          <Button
            component={Link}
            to="/profile"
            startIcon={<PersonIcon />}
            sx={{
              color: "#bbdefb",
              fontWeight: "bold",
              borderRadius: 3,
              px: 3,
              py: 1,
              "&:hover": {
                color: "#ffffff",
                bgcolor: "rgba(255,255,255,0.1)",
                transform: "scale(1.05)",
              },
              transition: "all 0.2s ease",
            }}
          >
            Profile
          </Button>

          {/* User Info */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mx: 2 }}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                background: isAdmin
                  ? "linear-gradient(135deg, #f093fb, #f5576c)"
                  : "linear-gradient(135deg, #4facfe, #00f2fe)",
                fontSize: "1rem",
                fontWeight: "bold",
              }}
            >
              {currentUser.username ? currentUser.username[0].toUpperCase() : "U"}
            </Avatar>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
              <Typography variant="body2" fontWeight="bold" sx={{ color: "white" }}>
                {currentUser.username}
              </Typography>
              <Chip
                label={isAdmin ? "Admin" : "User"}
                icon={isAdmin ? <AdminIcon /> : <PersonIcon />}
                size="small"
                sx={{
                  background: isAdmin
                    ? "linear-gradient(45deg, #f093fb, #f5576c)"
                    : "linear-gradient(45deg, #4facfe, #00f2fe)",
                  color: "white",
                  fontWeight: "bold",
                  height: "20px",
                  "& .MuiChip-icon": { color: "white" },
                  "& .MuiChip-label": { fontSize: "0.7rem" },
                }}
              />
            </Box>
          </Box>

          <Button
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
            sx={{
              color: "#f44336",
              fontWeight: "bold",
              borderRadius: 3,
              px: 3,
              py: 1,
              "&:hover": {
                color: "#ff7961",
                bgcolor: "rgba(244, 67, 54, 0.1)",
                transform: "scale(1.05)",
              },
              transition: "all 0.2s ease",
            }}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;