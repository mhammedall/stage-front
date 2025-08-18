import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
} from "@mui/material";
import HomeNavbar from "../components/HomeNavbar";
import {
  Send,
  CheckCircle,
} from "@mui/icons-material";
import Swal from "sweetalert2";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setLoading(false);
        Swal.fire({
          icon: 'success',
          title: 'Message Sent!',
          text: 'Thank you for contacting us. We\'ll get back to you soon.',
          confirmButtonColor: '#0D47A1'
        });
        setFormData({
          name: "",
          email: "",
          company: "",
          subject: "",
          message: "",
        });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      setLoading(false);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to send message. Please try again later.',
        confirmButtonColor: '#f44336'
      });
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "primary.dark",
        background: `linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)`,
        color: "white",
      }}
    >
      <HomeNavbar />

      {/* Contact Form */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          px: { xs: 3, md: 8 },
          py: { xs: 6, md: 12 },
        }}
      >
        <Box
          sx={{
            maxWidth: 600,
            width: "100%",
            bgcolor: "rgba(255,255,255,0.1)",
            borderRadius: 2,
            p: { xs: 3, md: 6 },
            boxShadow: 3,
            backdropFilter: "blur(10px)",
          }}
        >
          <Typography
            variant="h3"
            fontWeight="bold"
            mb={3}
            sx={{
              textShadow: "0 0 4px rgba(0,0,0,0.6)",
              fontSize: { xs: "2rem", md: "3rem" }
            }}
          >
            Contact Us
          </Typography>

          <Typography
            variant="h6"
            mb={4}
            sx={{
              opacity: 0.9,
              lineHeight: 1.6,
              color: "#bbdefb"
            }}
          >
            Have questions about ReserveHQ? Send us a message and we'll get back to you soon.
          </Typography>

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "rgba(255,255,255,0.9)",
                      borderRadius: 2,
                    },
                    "& .MuiInputLabel-root": {
                      color: "#666",
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "rgba(255,255,255,0.9)",
                      borderRadius: 2,
                    },
                    "& .MuiInputLabel-root": {
                      color: "#666",
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Company Name (Optional)"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "rgba(255,255,255,0.9)",
                      borderRadius: 2,
                    },
                    "& .MuiInputLabel-root": {
                      color: "#666",
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "rgba(255,255,255,0.9)",
                      borderRadius: 2,
                    },
                    "& .MuiInputLabel-root": {
                      color: "#666",
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  multiline
                  rows={4}
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "rgba(255,255,255,0.9)",
                      borderRadius: 2,
                    },
                    "& .MuiInputLabel-root": {
                      color: "#666",
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  startIcon={loading ? <CheckCircle /> : <Send />}
                  sx={{
                    py: 1.5,
                    px: 4,
                    background: "linear-gradient(90deg, #1565c0 0%, #0d47a1 100%)",
                    boxShadow: "0 0 8px rgba(0,0,0,0.6)",
                    fontWeight: "bold",
                    color: "#fff",
                    "&:hover": {
                      background: "linear-gradient(90deg, #0d47a1 0%, #1565c0 100%)",
                    },
                    "&:disabled": {
                      background: "linear-gradient(90deg, #1565c0 0%, #0d47a1 100%)",
                      opacity: 0.7,
                    },
                  }}
                >
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </Grid>
            </Grid>
          </form>

          {/* Contact Info */}
          <Box sx={{ mt: 4, pt: 4, borderTop: "1px solid rgba(255,255,255,0.2)" }}>
            <Typography variant="body2" color="#bbdefb" sx={{ mb: 2 }}>
              Or email us directly at:
            </Typography>
            <Typography variant="h6" color="white" fontWeight="bold">
              mhammedalleguee@gmail.com
            </Typography>
          </Box>

          {/* Bottom Links */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="body2" color="#bbdefb">
              <Link to="/" style={{ color: "#bbdefb", textDecoration: "underline", marginRight: "20px" }}>
                Back to Home
              </Link>
              <Link to="/about" style={{ color: "#bbdefb", textDecoration: "underline" }}>
                About Us
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Contact;
