import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  IconButton,
  Fade,
  Alert,
  CircularProgress,
  Divider,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MeetingRoom as RoomIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Visibility as ViewIcon,
} from "@mui/icons-material";
import Navbar from "../components/navbar";
import axios from "axios";

type Room = {
  id: number;
  name: string;
  size: number;
  availability: boolean;
  location: string;
  equipments: string;
  image: string;
  description: string;
  total_reservations?: number;
  upcoming_reservations?: number;
  created_at: string;
};

const RoomsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const [openDialog, setOpenDialog] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    size: "",
    availability: true,
    location: "",
    equipments: "",
    image: "",
    description: "",
  });

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = currentUser.role === "admin";

  useEffect(() => {
    if (!isAdmin) {
      navigate("/userdashboard");
      return;
    }
    fetchRooms();
  }, [isAdmin, navigate]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:3000/api/rooms");
      setRooms(response.data);
      setError(null);
    } catch (error) {
      console.error("Error fetching rooms:", error);
      setError("Failed to fetch rooms");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (room?: Room) => {
    if (room) {
      setEditingRoom(room);
      setFormData({
        name: room.name,
        size: room.size.toString(),
        availability: room.availability,
        location: room.location || "",
        equipments: room.equipments || "",
        image: room.image || "",
        description: room.description || "",
      });
    } else {
      setEditingRoom(null);
      setFormData({
        name: "",
        size: "",
        availability: true,
        location: "",
        equipments: "",
        image: "",
        description: "",
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingRoom(null);
    setError(null);
    setSuccess(null);
  };

  const handleSubmit = async () => {
    try {
      if (!formData.name || !formData.size) {
        setError("Name and size are required");
        return;
      }

      const token = localStorage.getItem("accessToken");
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      const roomData = {
        ...formData,
        size: parseInt(formData.size),
      };

      if (editingRoom) {
        await axios.put(`http://localhost:3000/api/rooms/${editingRoom.id}`, roomData, config);
        setSuccess("Room updated successfully!");
      } else {
        await axios.post("http://localhost:3000/api/rooms", roomData, config);
        setSuccess("Room created successfully!");
      }

      fetchRooms();
      handleCloseDialog();
    } catch (error: any) {
      console.error("Error saving room:", error);
      setError(error.response?.data?.error || "Failed to save room");
    }
  };

  const handleDelete = async (roomId: number) => {
    if (!window.confirm("Are you sure you want to delete this room?")) {
      return;
    }

    try {
      const token = localStorage.getItem("accessToken");
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.delete(`http://localhost:3000/api/rooms/${roomId}`, config);
      setSuccess("Room deleted successfully!");
      fetchRooms();
    } catch (error: any) {
      console.error("Error deleting room:", error);
      setError(error.response?.data?.error || "Failed to delete room");
    }
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {}
      <Paper
        elevation={0}
        sx={{
          width: { xs: 80, md: 280 },
          background: "linear-gradient(180deg, #1e3c72 0%, #2a5298 100%)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          height: "100vh",
          zIndex: 1000,
          borderRadius: 0,
        }}
      >
        {}
        <Box sx={{ p: 3, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
              <Typography variant="h6" fontWeight="bold">
                {currentUser.username || "Admin"}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Administrator
              </Typography>
            </Box>
          </Box>
        </Box>

        {}
        <Box sx={{ flex: 1, p: 2, display: "flex", flexDirection: "column" }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, flex: 1 }}>
            <Button
              onClick={() => window.location.href = "/admindashboard"}
              sx={{
                color: "white",
                justifyContent: { xs: "center", md: "flex-start" },
                py: 1.5,
                px: 2,
                borderRadius: 2,
                bgcolor: "transparent",
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                transition: "all 0.3s ease",
              }}
            >
              <Typography sx={{ display: { xs: "none", md: "block" } }}>DASHBOARD</Typography>
            </Button>
            <Button
              sx={{
                color: "white",
                justifyContent: { xs: "center", md: "flex-start" },
                py: 1.5,
                px: 2,
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.2)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                transition: "all 0.3s ease",
              }}
            >
              <Typography sx={{ display: { xs: "none", md: "block" } }}>ROOMS</Typography>
            </Button>
            <Button
              onClick={() => window.location.href = "/reservations-management"}
              sx={{
                color: "white",
                justifyContent: { xs: "center", md: "flex-start" },
                py: 1.5,
                px: 2,
                borderRadius: 2,
                bgcolor: "transparent",
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                transition: "all 0.3s ease",
              }}
            >
              <Typography sx={{ display: { xs: "none", md: "block" } }}>RESERVATIONS</Typography>
            </Button>
          </Box>

          {}
          <Box sx={{ mt: "auto", p: 1 }}>
            <Button
              onClick={() => {
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
                localStorage.removeItem("user");
                navigate("/login", { replace: true });
              }}
              sx={{
                color: "white",
                justifyContent: { xs: "center", md: "flex-start" },
                py: 1.5,
                px: 2,
                borderRadius: 2,
                width: "100%",
                bgcolor: "rgba(255,255,255,0.1)",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.2)",
                  transform: "scale(1.02)",
                },
                transition: "all 0.3s ease",
              }}
            >
              <Typography sx={{ display: { xs: "none", md: "block" } }}>LOGOUT</Typography>
            </Button>
          </Box>
        </Box>
      </Paper>

      {}
      <Box sx={{
        flexGrow: 1,
        ml: { xs: "80px", md: "280px" },
        p: 4,
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh"
      }}>
        <Fade in={true} timeout={500}>
          <Box>
            {}
            <Paper sx={{ 
              p: 4, 
              mb: 4, 
              borderRadius: 4,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              position: "relative",
              overflow: "hidden",
            }}>
              <Box sx={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box>
                  <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                    Rooms Management
                  </Typography>
                  <Typography variant="h6" sx={{ opacity: 0.9 }}>
                    Manage meeting rooms and their availability
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => handleOpenDialog()}
                  sx={{
                    bgcolor: "rgba(255,255,255,0.2)",
                    color: "white",
                    borderRadius: 3,
                    px: 3,
                    py: 1.5,
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.3)",
                      transform: "scale(1.05)",
                    },
                    transition: "all 0.2s ease",
                  }}
                >
                  Add New Room
                </Button>
              </Box>
            </Paper>

            {}
            {error && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setError(null)}>
                {error}
              </Alert>
            )}
            {success && (
              <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setSuccess(null)}>
                {success}
              </Alert>
            )}

            {}
            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                <CircularProgress size={48} sx={{ color: "#1e3c72" }} />
              </Box>
            ) : (
              <Grid container spacing={3}>
                {rooms.map((room) => (
                  <Grid item xs={12} sm={6} md={4} key={room.id}>
                    <Card
                      sx={{
                        borderRadius: 4,
                        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                        bgcolor: "white",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        position: "relative",
                        overflow: "hidden",
                        height: "100%",
                        "&:hover": {
                          transform: "translateY(-8px) scale(1.02)",
                          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                        },
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: "4px",
                          background: room.availability
                            ? "linear-gradient(90deg, #4caf50, #66bb6a)"
                            : "linear-gradient(90deg, #f44336, #ef5350)",
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        {}
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                          <Typography variant="h6" fontWeight="bold" sx={{ color: "#1e3c72" }}>
                            {room.name}
                          </Typography>
                          <Chip
                            label={room.availability ? "Available" : "Unavailable"}
                            size="small"
                            sx={{
                              bgcolor: room.availability ? "#4caf50" : "#f44336",
                              color: "white",
                              fontWeight: "bold",
                            }}
                          />
                        </Box>

                        {}
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            <strong>Capacity:</strong> {room.size} people
                          </Typography>
                          {room.location && (
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                              <strong>Location:</strong> {room.location}
                            </Typography>
                          )}
                          {room.equipments && (
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                              <strong>Equipment:</strong> {room.equipments}
                            </Typography>
                          )}
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            <strong>Total Reservations:</strong> {room.total_reservations || 0}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Upcoming:</strong> {room.upcoming_reservations || 0}
                          </Typography>
                        </Box>

                        <Divider sx={{ mb: 2 }} />

                        {}
                        <Box sx={{ display: "flex", gap: 1, justifyContent: "space-between" }}>
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<ViewIcon />}
                            sx={{ borderRadius: 2, flex: 1 }}
                          >
                            View
                          </Button>
                          <IconButton
                            onClick={() => handleOpenDialog(room)}
                            sx={{
                              color: "#1e3c72",
                              "&:hover": { bgcolor: "rgba(30, 60, 114, 0.1)" },
                            }}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            onClick={() => handleDelete(room.id)}
                            sx={{
                              color: "#f44336",
                              "&:hover": { bgcolor: "rgba(244, 67, 54, 0.1)" },
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}

            {}
            <Dialog
              open={openDialog}
              onClose={handleCloseDialog}
              maxWidth="sm"
              fullWidth
              PaperProps={{
                sx: {
                  borderRadius: 3,
                  maxHeight: "80vh",
                  m: 2,
                }
              }}
            >
              <DialogTitle sx={{
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                color: "white",
                textAlign: "center",
                py: 2,
              }}>
                <RoomIcon sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="h6" component="span">
                  {editingRoom ? "Modifier la Salle" : "Nouvelle Salle"}
                </Typography>
              </DialogTitle>
              <DialogContent sx={{ p: 3 }}>
                <Grid container spacing={2} sx={{ mt: 0.5 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Nom de la salle"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      fullWidth
                      required
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#1e3c72" },
                          "&.Mui-focused fieldset": { borderColor: "#1e3c72" },
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Capacité"
                      type="number"
                      value={formData.size}
                      onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                      fullWidth
                      required
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#1e3c72" },
                          "&.Mui-focused fieldset": { borderColor: "#1e3c72" },
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Localisation"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      fullWidth
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#1e3c72" },
                          "&.Mui-focused fieldset": { borderColor: "#1e3c72" },
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Équipements"
                      value={formData.equipments}
                      onChange={(e) => setFormData({ ...formData, equipments: e.target.value })}
                      fullWidth
                      size="small"
                      placeholder="Projecteur, Tableau..."
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#1e3c72" },
                          "&.Mui-focused fieldset": { borderColor: "#1e3c72" },
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      fullWidth
                      multiline
                      rows={2}
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#1e3c72" },
                          "&.Mui-focused fieldset": { borderColor: "#1e3c72" },
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="URL de l'image"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      fullWidth
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#1e3c72" },
                          "&.Mui-focused fieldset": { borderColor: "#1e3c72" },
                        }
                      }}
                    />
                  </Grid>
                </Grid>
              </DialogContent>
              <DialogActions sx={{ p: 2, gap: 1 }}>
                <Button
                  onClick={handleCloseDialog}
                  startIcon={<CancelIcon />}
                  sx={{
                    borderRadius: 2,
                    px: 2,
                    color: "#666",
                  }}
                >
                  Annuler
                </Button>
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  startIcon={<SaveIcon />}
                  sx={{
                    borderRadius: 2,
                    px: 2,
                    background: "linear-gradient(45deg, #667eea, #764ba2)",
                    "&:hover": {
                      background: "linear-gradient(45deg, #764ba2, #667eea)",
                    },
                  }}
                >
                  {editingRoom ? "Modifier" : "Créer"}
                </Button>
              </DialogActions>
            </Dialog>
          </Box>
        </Fade>
      </Box>
    </Box>
  );
};

export default RoomsManagement;