import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";

const Logout: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const logout = async () => {
      const refreshToken = localStorage.getItem("refreshToken");

      try {
        if (refreshToken) {
          await fetch("http://localhost:3000/api/auth/logout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken }),
          });
        }
      } catch (error) {
        console.error("Error during logout:", error);
      } finally {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        navigate("/", { replace: true });
      }
    };

    logout();
  }, [navigate]);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "primary.dark", background: `linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)`, color: "white", px: { xs: 3, md: 8 }, py: { xs: 6, md: 12 }, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      <Box sx={{ maxWidth: 400, width: "100%", bgcolor: "rgba(255,255,255,0.1)", borderRadius: 2, p: 4, boxShadow: 3, backdropFilter: "blur(10px)" }}>
        <Typography variant="h5" fontWeight="bold" mb={2} sx={{ textShadow: "0 0 4px rgba(0,0,0,0.6)" }}>Logging out...</Typography>
        <Typography>Please wait while we log you out and redirect you to the home page.</Typography>
      </Box>
    </Box>
  );
};

export default Logout;