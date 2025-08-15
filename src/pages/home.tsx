import React from "react";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";

const Home: React.FC = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
        bgcolor: "primary.dark", 
        background: `linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)`, 
        color: "white",
        px: 8,
        py: 4,
        textAlign: "center",
      }}
    >
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        <h1 className="text-5xl font-extrabold mb-6 max-w-3xl">
          Welcome to ReserveHQ
        </h1>
        <p className="text-xl max-w-xl mb-10" style={{ color: "#bbdefb" }}>
          Please login to view and manage meeting rooms.
        </p>
        <Link
          to="/login"
          className="bg-gradient-to-r from-blue-800 to-blue-900 font-semibold px-12 py-4 rounded-lg shadow-lg hover:from-blue-900 hover:to-blue-800 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-700 focus:ring-opacity-50"
          style={{
            color: "#fff",
            textShadow: "0 0 4px rgba(0,0,0,0.6)",
          }}
        >
          Login
        </Link>
      </main>
    </Box>
  );
};

export default Home;
