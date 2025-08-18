import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Container,
  Card,
  CardContent,
  Chip,
  Stack,
  Paper,
  Button,
} from "@mui/material";
import HomeNavbar from "../components/HomeNavbar";
import {
  Speed,
  Security,
  Group,
  Analytics,
  CheckCircle,
  ArrowForward,
} from "@mui/icons-material";

const About: React.FC = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <HomeNavbar />

      {/* Hero Section */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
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
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Chip
              label="✨ About Our Mission"
              sx={{
                mb: 3,
                bgcolor: "rgba(255,255,255,0.2)",
                color: "white",
                fontWeight: "bold",
                backdropFilter: "blur(10px)",
              }}
            />
            <Typography
              variant="h2"
              fontWeight="bold"
              sx={{
                mb: 3,
                fontSize: { xs: "2.5rem", md: "3.5rem" },
              }}
            >
              About <Box component="span" sx={{ color: "#FFD700" }}>ReserveHQ</Box>
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                opacity: 0.9,
                maxWidth: "800px",
                mx: "auto",
                lineHeight: 1.6,
              }}
            >
              We're revolutionizing how teams manage their workspace. Our mission is to eliminate
              the friction in meeting room booking and empower organizations to work more efficiently.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Mission Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "white" }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" fontWeight="bold" sx={{ mb: 3, color: "#1e293b" }}>
                Our Mission
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
                At ReserveHQ, we believe that great work happens when teams can focus on what matters most.
                That's why we've built an intelligent platform that takes the complexity out of workspace management.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, mb: 4 }}>
                Our platform helps teams streamline their meeting room bookings, reduce scheduling conflicts,
                and create more productive work environments through intuitive design and powerful features.
                Built with simplicity and efficiency in mind, ReserveHQ makes workspace management effortless.
              </Typography>
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                size="large"
                startIcon={<ArrowForward />}
                sx={{
                  borderRadius: "50px",
                  px: 4,
                  py: 1.5,
                  background: `linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)`,
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 32px rgba(13, 71, 161, 0.3)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                Get in Touch
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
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
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
                  Our Focus
                </Typography>
                <Typography variant="h6" sx={{ mb: 2, opacity: 0.9 }}>
                  Built for Modern Workplaces
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.8, lineHeight: 1.6 }}>
                  We focus on creating intuitive, reliable solutions that make meeting room
                  management effortless for teams of all sizes. Every feature is designed
                  with user experience and efficiency in mind.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Values Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "#f8fafc" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 8 }}>
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 2, color: "#1e293b" }}>
              Our Core Values
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: "600px", mx: "auto" }}>
              The principles that guide everything we do and shape our approach to workspace management.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                icon: <Speed sx={{ fontSize: 40 }} />,
                title: "Simplicity First",
                description: "We believe the best solutions are the simplest ones. Every feature is designed with user experience at its core.",
                color: "#0D47A1",
                bgColor: "rgba(13, 71, 161, 0.1)",
              },
              {
                icon: <Security sx={{ fontSize: 40 }} />,
                title: "Trust & Security",
                description: "Your data security is paramount. We implement industry-leading security measures to protect your information.",
                color: "#1976D2",
                bgColor: "rgba(25, 118, 210, 0.1)",
              },
              {
                icon: <Group sx={{ fontSize: 40 }} />,
                title: "Team Collaboration",
                description: "Great work happens when teams work together seamlessly. We build tools that bring people together.",
                color: "#42A5F5",
                bgColor: "rgba(66, 165, 245, 0.1)",
              },
              {
                icon: <Analytics sx={{ fontSize: 40 }} />,
                title: "Data-Driven",
                description: "Every decision is backed by data. We provide insights that help you optimize your workspace usage.",
                color: "#0D47A1",
                bgColor: "rgba(13, 71, 161, 0.1)",
              },
            ].map((value, idx) => (
              <Grid item xs={12} md={6} key={idx}>
                <Card
                  sx={{
                    p: 4,
                    height: "100%",
                    borderRadius: 4,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    border: "1px solid rgba(0,0,0,0.05)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                    },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 3 }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: "50%",
                        bgcolor: value.bgColor,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        color: value.color,
                      }}
                    >
                      {value.icon}
                    </Box>
                    <Box>
                      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, color: "#1e293b" }}>
                        {value.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                        {value.description}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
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
            Ready to transform your workspace?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join us in revolutionizing how teams manage their meeting rooms and collaborate more effectively.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
            <Button
              component={Link}
              to="/"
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
              Back to Home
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
    </Box>
  );
};

export default About;
