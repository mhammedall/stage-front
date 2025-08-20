import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");

  const validateEmail = (email: string) => {
    if (!email) {
      setEmailError("Email is required");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Email is invalid");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setEmailError("");
    setError("");
    setMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!validateEmail(email)) return;

    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to send reset link. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "primary.dark",
        background: `linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)`,
        color: "white",
        px: { xs: 3, md: 8 },
        py: { xs: 6, md: 12 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          maxWidth: 400,
          width: "100%",
          bgcolor: "rgba(255,255,255,0.1)",
          borderRadius: 2,
          p: 4,
          boxShadow: 3,
          backdropFilter: "blur(10px)",
        }}
        noValidate
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          mb={2}
          sx={{ textShadow: "0 0 4px rgba(0,0,0,0.6)" }}
        >
          Forgot Password
        </Typography>

        <Typography
          variant="body1"
          mb={4}
          sx={{ color: "#bbdefb", opacity: 0.9 }}
        >
          Enter your email address and we'll send you a link to reset your password.
        </Typography>

        {message && (
          <Alert
            severity="success"
            sx={{
              mb: 2,
              bgcolor: "rgba(76, 175, 80, 0.2)",
              color: "#4caf50",
              "& .MuiAlert-icon": { color: "#4caf50" }
            }}
          >
            {message}
          </Alert>
        )}

        {error && (
          <Alert
            severity="error"
            sx={{
              mb: 2,
              bgcolor: "rgba(244, 67, 54, 0.2)",
              color: "#f44336",
              "& .MuiAlert-icon": { color: "#f44336" }
            }}
          >
            {error}
          </Alert>
        )}

        <TextField
          label="Email Address"
          name="email"
          type="email"
          value={email}
          onChange={handleEmailChange}
          error={!!emailError}
          helperText={emailError}
          fullWidth
          margin="normal"
          InputProps={{
            sx: {
              bgcolor: "rgba(255,255,255,0.15)",
              color: "white",
              "& .MuiInputBase-input": { color: "white" },
              "& .MuiFormHelperText-root": { color: "#f44336" },
            },
          }}
          InputLabelProps={{ sx: { color: "#bbdefb" } }}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          disabled={loading}
          sx={{
            mt: 3,
            py: 1.5,
            background: "linear-gradient(90deg, #1565c0 0%, #0d47a1 100%)",
            boxShadow: "0 0 8px rgba(0,0,0,0.6)",
            fontWeight: "bold",
            color: "#fff",
            "&:hover": { background: "linear-gradient(90deg, #0d47a1 0%, #1565c0 100%)" },
          }}
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>

        <Box mt={3}>
          <Link to="/login" style={{ color: "#bbdefb", textDecoration: "underline" }}>
            Back to Login
          </Link>
        </Box>

        <Typography mt={2} textAlign="center" fontSize="0.75rem" color="#bbdefb">
          <Link to="/" style={{ color: "#bbdefb", textDecoration: "underline" }}>
            Back to Home
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default ForgotPassword;
