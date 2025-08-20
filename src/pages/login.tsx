import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography } from "@mui/material";

const Login: React.FC = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const parsed = JSON.parse(user);
      if (parsed.role === "admin") navigate("/admindashboard", { replace: true });
      else navigate("/userdashboard", { replace: true });
    }
  }, [navigate]);

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
    setApiError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.error || "Login failed");
      } else {
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);

        localStorage.setItem(
          "user",
          JSON.stringify({
            username: data.username,
            email: data.email,
            role: data.role,
          })
        );

        if (data.role === "admin") {
          navigate("/admindashboard", { replace: true });
        } else {
          navigate("/userdashboard", { replace: true });
        }
      }
    } catch (error) {
      setApiError("Something went wrong. Please try again.");
      console.error("Login error:", error);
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
          mb={4}
          sx={{ textShadow: "0 0 4px rgba(0,0,0,0.6)" }}
        >
          Login
        </Typography>

        {apiError && (
          <Typography
            variant="body1"
            color="error"
            mb={2}
            sx={{ fontWeight: "600", textAlign: "center" }}
          >
            {apiError}
          </Typography>
        )}

        <TextField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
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
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={!!errors.password}
          helperText={errors.password}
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
          {loading ? "Logging in..." : "Log In"}
        </Button>

        <Box mt={3}>
          <Link to="/forgot-password" style={{ color: "#bbdefb", textDecoration: "underline" }}>
            Forgot Password?
          </Link>
        </Box>

        <Typography mt={4} color="#bbdefb">
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: "#90caf9", textDecoration: "underline" }}>
            Sign up
          </Link>
        </Typography>

        <Typography mt={2} textAlign="center" fontSize="0.75rem" color="#bbdefb">
          <Link to="/" style={{ color: "#bbdefb", textDecoration: "underline" }}>
            Back to Home
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Login;