import React, { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";

const ResetPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const navigate = useNavigate();

  const validatePassword = () => {
    let isValid = true;

    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters long");
      isValid = false;
    } else {
      setPasswordError("");
    }

    if (!confirmPassword) {
      setConfirmPasswordError("Please confirm your password");
      isValid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
      isValid = false;
    } else {
      setConfirmPasswordError("");
    }

    return isValid;
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setPasswordError("");
    setError("");
    setMessage("");
  };

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
    setConfirmPasswordError("");
    setError("");
    setMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!validatePassword()) return;

    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } else {
        setError(data.error || "Failed to reset password");
      }
    } catch (err) {
      setError("Server error, try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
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
          sx={{
            maxWidth: 400,
            width: "100%",
            bgcolor: "rgba(255,255,255,0.1)",
            borderRadius: 2,
            p: 4,
            boxShadow: 3,
            backdropFilter: "blur(10px)",
          }}
        >
          <Typography
            variant="h4"
            fontWeight="bold"
            mb={2}
            sx={{ textShadow: "0 0 4px rgba(0,0,0,0.6)" }}
          >
            Invalid Reset Link
          </Typography>
          <Typography variant="body1" mb={3} sx={{ color: "#bbdefb" }}>
            The password reset link is invalid or has expired.
          </Typography>
          <Button
            component={Link}
            to="/forgot-password"
            fullWidth
            variant="contained"
            sx={{
              py: 1.5,
              background: "linear-gradient(90deg, #1565c0 0%, #0d47a1 100%)",
              boxShadow: "0 0 8px rgba(0,0,0,0.6)",
              fontWeight: "bold",
              color: "#fff",
              "&:hover": { background: "linear-gradient(90deg, #0d47a1 0%, #1565c0 100%)" },
            }}
          >
            Request New Reset Link
          </Button>
        </Box>
      </Box>
    );
  }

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
          Reset Password
        </Typography>

        <Typography
          variant="body1"
          mb={4}
          sx={{ color: "#bbdefb", opacity: 0.9 }}
        >
          Enter your new password below.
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
          label="New Password"
          name="password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          error={!!passwordError}
          helperText={passwordError}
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

        <TextField
          label="Confirm New Password"
          name="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
          error={!!confirmPasswordError}
          helperText={confirmPasswordError}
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
          {loading ? "Resetting..." : "Reset Password"}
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

export default ResetPassword;
