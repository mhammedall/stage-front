import React from "react";
import Navbar from "../components/navbar";
import { FaLeaf, FaClock, FaUsers } from "react-icons/fa";
import { Box } from "@mui/material";

export default function About() {
  const benefits = [
    {
      title: "Easy Room Booking",
      description: "Book the perfect space in just a few clicks.",
      icon: <FaLeaf size={28} />,
      color: "bg-green-200 text-green-800",
    },
    {
      title: "Real-Time Availability",
      description: "See live room status and avoid conflicts.",
      icon: <FaClock size={28} />,
      color: "bg-purple-200 text-purple-800",
    },
    {
      title: "Team Collaboration",
      description: "Share bookings and keep your team in sync.",
      icon: <FaUsers size={28} />,
      color: "bg-yellow-200 text-yellow-800",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        px: { xs: 3, md: 8 },
        py: { xs: 4, md: 10 },
        bgcolor: "primary.dark",
        background: `linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)`,
        color: "white",
        textAlign: "center",
        position: "relative",
      }}
    >
      

      <section>
        <Box maxWidth="md" mx="auto" mb={8} px={2}>
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              marginBottom: "1.5rem",
              textShadow: "0 0 4px rgba(0,0,0,0.6)",
            }}
          >
            About Us
          </h1>
          <p
            style={{  
              fontSize: "1.125rem",
              lineHeight: 1.6,
              color: "#bbdefb",
              textShadow: "0 0 3px rgba(0,0,0,0.5)",
              maxWidth: 700,
              margin: "0 auto",
            }}
          >
            Our platform was built with one mission in mind — to simplify the
            way teams manage and book meeting spaces. We understand the
            challenges of scheduling in busy workplaces, so we’ve created a
            modern, user-friendly system that blends speed, accuracy, and
            collaboration. From small startups to large organizations, our
            solution adapts to your needs, helping you save time, reduce
            conflicts, and focus on what really matters — productive meetings
            and meaningful teamwork.
          </p>
        </Box>

        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 256,
            height: 256,
            bgcolor: "transparent",
            background: "linear-gradient(to bottom, #00bcd4, #2196f3)",
            borderRadius: "50%",
            filter: "blur(80px)",
            opacity: 0.3,
            zIndex: 0,
          }}
        />
      </section>

      <section>
        <h2
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            margin: "3rem 0 2rem",
            textShadow: "0 0 4px rgba(0,0,0,0.6)",
          }}
        >
          Values
        </h2>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 4,
            maxWidth: "960px",
            margin: "0 auto",
            position: "relative",
            zIndex: 10,
          }}
        >
          {benefits.map((benefit, index) => (
            <Box
              key={index}
              sx={{
                bgcolor: "white",
                borderRadius: 3,
                boxShadow: 3,
                p: 4,
                textAlign: "center",
                transition: "box-shadow 0.3s ease",
                "&:hover": {
                  boxShadow: 6,
                },
              }}
            >
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  mb: 3,
                  mx: "auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "inherit",
                }}
                className={benefit.color}
              >
                {benefit.icon}
              </Box>
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  marginBottom: "0.5rem",
                  color: "#424242",
                  textShadow: "0 0 2px rgba(255,255,255,0.3)",
                }}
              >
                {benefit.title}
              </h3>
              <p style={{ color: "#616161", fontSize: "0.875rem" }}>
                {benefit.description}
              </p>
            </Box>
          ))}
        </Box>
      </section>
    </Box>
  );
}
