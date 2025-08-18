import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Container,
  Chip,
  Stack,
  Paper,
} from "@mui/material";
import HomeNavbar from "../components/HomeNavbar";
import FeatureCarousel from "../components/FeatureCarousel";
import {
  MeetingRoom,
  Group,
  Schedule,
  Security,
  Analytics,
  Speed,
  ArrowForward,
  PlayArrow,
} from "@mui/icons-material";

const Home: React.FC = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary" }}>
      {/* Navbar */}
      <HomeNavbar />

      {/* Hero Section */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background: `linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)`,
          color: "white",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background Pattern */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
            zIndex: 1,
          }}
        />
        
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
                <Chip
                  label="✨ Smart Workspace Management"
                  sx={{
                    mb: 3,
                    bgcolor: "rgba(255,255,255,0.2)",
                    color: "white",
                    fontWeight: "bold",
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Typography 
                  variant="h1" 
                  sx={{ 
                    fontSize: { xs: "2.5rem", md: "3.5rem", lg: "4rem" },
                    fontWeight: 800,
                    mb: 3,
                    lineHeight: 1.1,
                  }}
                >
                  Book Meeting Rooms
                  <Box component="span" sx={{ color: "#FFD700" }}> Instantly</Box>
                </Typography>
                <Typography 
                  variant="h5" 
                  sx={{ 
                    mb: 4, 
                    opacity: 0.9,
                    fontWeight: 400,
                    lineHeight: 1.6,
                  }}
                >
                  Streamline your workplace with intelligent room booking. 
                  Real-time availability, seamless scheduling, and team collaboration.
                </Typography>
                
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 4 }}>
                  <Button
                    component={Link}
                    to="/signup"
                    variant="contained"
                    size="large"
                    startIcon={<ArrowForward />}
                    sx={{
                      borderRadius: "50px",
                      px: 4,
                      py: 1.5,
                      fontSize: "1.1rem",
                      fontWeight: "bold",
                      bgcolor: "white",
                      color: "#0D47A1",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                      "&:hover": { 
                        bgcolor: "#f5f5f5",
                        transform: "translateY(-2px)",
                        boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Get Started
                  </Button>
                  <Button
                    component={Link}
                    to="/about"
                    variant="outlined"
                    size="large"
                    startIcon={<PlayArrow />}
                    sx={{
                      borderRadius: "50px",
                      px: 4,
                      py: 1.5,
                      fontSize: "1.1rem",
                      fontWeight: "bold",
                      borderColor: "white",
                      color: "white",
                      "&:hover": { 
                        borderColor: "white",
                        bgcolor: "rgba(255,255,255,0.1)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Learn More
                  </Button>
                </Stack>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Box sx={{ position: "relative", textAlign: "center" }}>
                {/* Mock Dashboard Preview */}
                <Paper
                  elevation={24}
                  sx={{
                    p: 3,
                    borderRadius: 4,
                    bgcolor: "rgba(255,255,255,0.95)",
                    backdropFilter: "blur(20px)",
                    transform: "rotate(5deg)",
                    transition: "transform 0.3s ease",
                    "&:hover": { transform: "rotate(0deg)" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#ff5f56", mr: 1 }} />
                    <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#ffbd2e", mr: 1 }} />
                    <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#27ca3f" }} />
                  </Box>
                  <Typography variant="h6" color="text.primary" fontWeight="bold" sx={{ mb: 2 }}>
                    Available Rooms
                  </Typography>
                  {[
                    { name: "Conference Room A", status: "Available", color: "#4caf50" },
                    { name: "Meeting Room B", status: "Occupied", color: "#f44336" },
                    { name: "Boardroom C", status: "Available", color: "#4caf50" },
                  ].map((room, idx) => (
                    <Box key={idx} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1, p: 1, borderRadius: 2, bgcolor: "#f5f5f5" }}>
                      <Typography variant="body2" color="text.primary">{room.name}</Typography>
                      <Chip label={room.status} size="small" sx={{ bgcolor: room.color, color: "white", fontSize: "0.7rem" }} />
                    </Box>
                  ))}
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ bgcolor: "#f8fafc" }}>
        <FeatureCarousel />
      </Box>



      {/* Why Choose Us Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "white" }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" fontWeight="bold" sx={{ mb: 3, color: "#1e293b" }}>
                Why Choose ReserveHQ?
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
                Built specifically for modern workplaces, our platform eliminates the hassle
                of meeting room management and helps your team stay organized and productive.
              </Typography>
              <Stack spacing={3}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ width: 24, height: 24, borderRadius: "50%", bgcolor: "#4caf50", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography variant="body2" color="white" fontWeight="bold">✓</Typography>
                  </Box>
                  <Typography variant="body1" fontWeight="medium">
                    Real-time room availability
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ width: 24, height: 24, borderRadius: "50%", bgcolor: "#4caf50", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography variant="body2" color="white" fontWeight="bold">✓</Typography>
                  </Box>
                  <Typography variant="body1" fontWeight="medium">
                    Easy booking and management
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ width: 24, height: 24, borderRadius: "50%", bgcolor: "#4caf50", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography variant="body2" color="white" fontWeight="bold">✓</Typography>
                  </Box>
                  <Typography variant="body1" fontWeight="medium">
                    Team collaboration tools
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ width: 24, height: 24, borderRadius: "50%", bgcolor: "#4caf50", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography variant="body2" color="white" fontWeight="bold">✓</Typography>
                  </Box>
                  <Typography variant="body1" fontWeight="medium">
                    Admin dashboard for oversight
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ position: "relative" }}>
                <Paper
                  elevation={8}
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    background: `linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)`,
                    color: "white",
                    textAlign: "center",
                  }}
                >
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                    "Experience seamless room booking with ReserveHQ.
                    Our intuitive platform makes workspace management effortless."
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mt: 3 }}>
                    <Box sx={{ width: 48, height: 48, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", mr: 2 }}>
                      <Typography variant="h6" fontWeight="bold">R</Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle1" fontWeight="bold">
                        ReserveHQ Team
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        Workspace Solutions
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          background: `linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)`,
          color: "white",
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight="bold" sx={{ mb: 3 }}>
            Ready to streamline your workspace?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Start organizing your meeting rooms and boost your team's productivity today.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
            <Button
              component={Link}
              to="/signup"
              variant="contained"
              size="large"
              sx={{
                borderRadius: "50px",
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: "bold",
                bgcolor: "white",
                color: "#0D47A1",
                "&:hover": {
                  bgcolor: "#f5f5f5",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Get Started
            </Button>
            <Button
              component={Link}
              to="/contact"
              variant="outlined"
              size="large"
              sx={{
                borderRadius: "50px",
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: "bold",
                borderColor: "white",
                color: "white",
                "&:hover": {
                  borderColor: "white",
                  bgcolor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              Contact Us
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 6, bgcolor: "#1e293b", color: "white" }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                ReserveHQ
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
                The smart way to manage your meeting rooms and workspace bookings.
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.6 }}>
                © {new Date().getFullYear()} ReserveHQ. All rights reserved.
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
                Company
              </Typography>
              <Stack spacing={1}>
                <Typography
                  component={Link}
                  to="/about"
                  variant="body2"
                  sx={{
                    opacity: 0.8,
                    textDecoration: "none",
                    color: "inherit",
                    "&:hover": { opacity: 1 }
                  }}
                >
                  About
                </Typography>
                <Typography
                  component={Link}
                  to="/contact"
                  variant="body2"
                  sx={{
                    opacity: 0.8,
                    textDecoration: "none",
                    color: "inherit",
                    "&:hover": { opacity: 1 }
                  }}
                >
                  Contact
                </Typography>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
