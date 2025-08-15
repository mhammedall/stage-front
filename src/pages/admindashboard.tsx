import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Avatar,
  Chip,
  IconButton,
  Fade,
  Slide,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
  Paper,
  Badge,
  Alert,
  Switch,
  FormControlLabel,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
  Logout as LogoutIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  Email as EmailIcon,
  MeetingRoom as RoomIcon,
  EventNote as ReservationIcon,
  Add as AddIcon,
  Visibility as VisibilityIcon,
} from "@mui/icons-material";
import Navbar from "../components/navbar";
import axios from "axios";

type User = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  role: string;
  num_tel?: string;
  entreprise?: string;
  created_at: string;
};

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("dashboard");

  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editData, setEditData] = useState<Partial<User>>({});

  const [openRoomDialog, setOpenRoomDialog] = useState(false);
  const [editingRoom, setEditingRoom] = useState<any | null>(null);
  const [roomFormData, setRoomFormData] = useState({
    name: "",
    capacity: "",
    floor: "",
    room_type: "meeting",
    availability: true,
    location: "",
    amenities: "",
    image: "",
  });

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (activeTab === "users") {
      fetchUsers();
    } else if (activeTab === "rooms") {
      fetchRooms();
    } else if (activeTab === "reservations") {
      fetchReservations();
    }
  }, [activeTab]);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) throw new Error("Access token missing");

      const response = await axios.get("http://localhost:3000/users", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(response.data);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const fetchRooms = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get("http://localhost:3000/rooms");
      setRooms(response.data);
    } catch (error) {
      console.error("Error fetching rooms:", error);
      setError("Failed to fetch rooms");
    } finally {
      setLoading(false);
    }
  };

  const fetchReservations = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) throw new Error("Access token missing");

      const response = await axios.get("http://localhost:3000/reservations", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReservations(response.data);
    } catch (error: any) {
      console.error("Error fetching reservations:", error);
      setError(error.response?.data?.error || "Failed to fetch reservations");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const user = users.find(u => u.id === id);
    if (!window.confirm(`Are you sure you want to delete ${user?.first_name} ${user?.last_name}? This action cannot be undone.`)) return;

    try {
      const token = localStorage.getItem("accessToken");
      await axios.delete(`http://localhost:3000/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(users.filter((u) => u.id !== id));

      setError(null);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || "Failed to delete user");
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setEditData(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const handleSave = async () => {
    if (!editingUser) return;

    const { first_name, last_name, email, username, role } = editData;
    if (!first_name || !last_name || !email || !username || !role) {
      setError("Please fill all required fields (First Name, Last Name, Email, Username, Role)");
      return;
    }

    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.put(
        `http://localhost:3000/users/${editingUser.id}`,
        editData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? { ...u, ...editData } : u))
      );

      setEditingUser(null);
      setError(null);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || "Failed to update user");
    }
  };

  const handleOpenRoomDialog = (room?: any) => {
    if (room) {
      setEditingRoom(room);
      setRoomFormData({
        name: room.name,
        capacity: room.capacity?.toString() || "",
        floor: room.floor?.toString() || "",
        room_type: room.room_type || "meeting",
        availability: room.availability,
        location: room.location || "",
        amenities: room.amenities || "",
        image: room.image || "",
      });
    } else {
      setEditingRoom(null);
      setRoomFormData({
        name: "",
        capacity: "",
        floor: "",
        room_type: "meeting",
        availability: true,
        location: "",
        amenities: "",
        image: "",
      });
    }
    setOpenRoomDialog(true);
  };

  const handleCloseRoomDialog = () => {
    setOpenRoomDialog(false);
    setEditingRoom(null);
    setError(null);
    setSuccess(null);
  };

  const handleRoomSubmit = async () => {
    try {
      if (!roomFormData.name || !roomFormData.capacity || !roomFormData.floor) {
        setError("Name, capacity, and floor are required");
        return;
      }

      const token = localStorage.getItem("accessToken");
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      const roomData = {
        name: roomFormData.name,
        capacity: parseInt(roomFormData.capacity),
        floor: parseInt(roomFormData.floor),
        room_type: roomFormData.room_type,
        availability: roomFormData.availability,
        location: roomFormData.location,
        amenities: roomFormData.amenities,
        image: roomFormData.image,
      };

      if (editingRoom) {
        await axios.put(`http://localhost:3000/rooms/${editingRoom.id}`, roomData, config);
        setSuccess("Room updated successfully!");
      } else {
        await axios.post("http://localhost:3000/rooms", roomData, config);
        setSuccess("Room created successfully!");
      }

      fetchRooms();
      handleCloseRoomDialog();
    } catch (error: any) {
      console.error("Error saving room:", error);
      setError(error.response?.data?.error || "Failed to save room");
    }
  };

  const handleDeleteRoom = async (roomId: number) => {
    const room = rooms.find(r => r.id === roomId);
    if (!window.confirm(`Are you sure you want to delete ${room?.name}? This action cannot be undone.`)) {
      return;
    }

    try {
      const token = localStorage.getItem("accessToken");
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.delete(`http://localhost:3000/rooms/${roomId}`, config);
      setSuccess("Room deleted successfully!");
      fetchRooms();
    } catch (error: any) {
      console.error("Error deleting room:", error);
      setError(error.response?.data?.error || "Failed to delete room");
    }
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)" }}>
      {}
      <Paper
        elevation={8}
        sx={{
          width: "280px",
          minWidth: "280px",
          background: "linear-gradient(180deg, #1e3c72 0%, #2a5298 100%)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 100%)",
            pointerEvents: "none",
          },
        }}
      >
        {}
        <Box sx={{ p: 3, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white" }}>
              <AdminIcon />
            </Avatar>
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
              onClick={() => setActiveTab("dashboard")}
              startIcon={<DashboardIcon />}
              sx={{
                color: "white",
                justifyContent: { xs: "center", md: "flex-start" },
                py: 1.5,
                px: 2,
                borderRadius: 2,
                bgcolor: activeTab === "dashboard" ? "rgba(255,255,255,0.2)" : "transparent",
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                transition: "all 0.3s ease",
              }}
            >
              <Typography sx={{ display: { xs: "none", md: "block" } }}>Dashboard</Typography>
            </Button>
            <Button
              onClick={() => setActiveTab("users")}
              startIcon={<PeopleIcon />}
              sx={{
                color: "white",
                justifyContent: { xs: "center", md: "flex-start" },
                py: 1.5,
                px: 2,
                borderRadius: 2,
                bgcolor: activeTab === "users" ? "rgba(255,255,255,0.2)" : "transparent",
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                transition: "all 0.3s ease",
                position: "relative",
              }}
            >
              <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
                <Chip
                  label={users.length}
                  size="small"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.2)",
                    color: "white",
                    fontWeight: "bold",
                    minWidth: "24px",
                    height: "20px",
                  }}
                />
                <Typography>Users</Typography>
              </Box>
            </Button>
            <Button
              onClick={() => setActiveTab("rooms")}
              startIcon={<RoomIcon />}
              sx={{
                color: "white",
                justifyContent: { xs: "center", md: "flex-start" },
                py: 1.5,
                px: 2,
                borderRadius: 2,
                bgcolor: activeTab === "rooms" ? "rgba(255,255,255,0.2)" : "transparent",
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                transition: "all 0.3s ease",
              }}
            >
              <Typography sx={{ display: { xs: "none", md: "block" } }}>ROOMS</Typography>
            </Button>
            <Button
              onClick={() => setActiveTab("reservations")}
              startIcon={<ReservationIcon />}
              sx={{
                color: "white",
                justifyContent: { xs: "center", md: "flex-start" },
                py: 1.5,
                px: 2,
                borderRadius: 2,
                bgcolor: activeTab === "reservations" ? "rgba(255,255,255,0.2)" : "transparent",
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
              onClick={handleLogout}
              startIcon={<LogoutIcon />}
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
              <Typography sx={{ display: { xs: "none", md: "block" } }}>Logout</Typography>
            </Button>
          </Box>
        </Box>
      </Paper>

      {}
      <Box sx={{ flexGrow: 1, p: 4, overflowY: "auto", bgcolor: "#f8fafc" }}>
        {}
        {(activeTab === "dashboard" || activeTab === "users") && (
          <Paper
            elevation={0}
            sx={{
              mb: 4,
              p: 4,
              borderRadius: 4,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><pattern id=\"grain\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"><circle cx=\"50\" cy=\"50\" r=\"1\" fill=\"%23ffffff\" opacity=\"0.1\"/></pattern></defs><rect width=\"100\" height=\"100\" fill=\"url(%23grain)\"/></svg>')",
                pointerEvents: "none",
              }
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography
                variant="h3"
                fontWeight="bold"
                sx={{ mb: 1 }}
              >
                Admin Dashboard
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                Welcome back, {currentUser.username}!
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.8 }}>
                {activeTab === "dashboard"
                  ? "Overview of your application statistics and metrics"
                  : `Managing ${users.length} users in the system`
                }
              </Typography>
            </Box>
          </Paper>
        )}

        {}
        {activeTab === "dashboard" && (
          <Fade in={true} timeout={500}>
            <Grid container spacing={3}>
              {}
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  borderRadius: 3,
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-8px)" }
                }}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <Box>
                        <Typography variant="h4" fontWeight="bold">{users.length}</Typography>
                        <Typography variant="body2">Total Users</Typography>
                      </Box>
                      <PeopleIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                  color: "white",
                  borderRadius: 3,
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-8px)" }
                }}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <Box>
                        <Typography variant="h4" fontWeight="bold">
                          {users.filter(u => u.role === "admin").length}
                        </Typography>
                        <Typography variant="body2">Admins</Typography>
                      </Box>
                      <AdminIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                  color: "white",
                  borderRadius: 3,
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-8px)" }
                }}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <Box>
                        <Typography variant="h4" fontWeight="bold">
                          {users.filter(u => u.role === "user").length}
                        </Typography>
                        <Typography variant="body2">Regular Users</Typography>
                      </Box>
                      <PersonIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                  color: "white",
                  borderRadius: 3,
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-8px)" }
                }}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <Box>
                        <Typography variant="h4" fontWeight="bold">
                          {users.filter(u => u.entreprise).length}
                        </Typography>
                        <Typography variant="body2">With Company</Typography>
                      </Box>
                      <BusinessIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Fade>
        )}

        {}
        {activeTab === "users" && (
          <Fade in={true} timeout={500}>
            <Box>
              {}
              <Box sx={{ mb: 3 }}>
                <Typography variant="h5" fontWeight="bold" sx={{ color: "#1e3c72", mb: 0.5 }}>
                  User Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {users.length} users in the system
                </Typography>
              </Box>

              {loading && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3, justifyContent: "center" }}>
                  <CircularProgress size={32} sx={{ color: "#1e3c72" }} />
                  <Typography variant="h6" color="#1e3c72">Loading users...</Typography>
                </Box>
              )}

              {error && (
                <Paper sx={{
                  p: 3,
                  mb: 3,
                  bgcolor: "#ffebee",
                  border: "1px solid #f44336",
                  borderRadius: 3,
                  boxShadow: "0 4px 16px rgba(244, 67, 54, 0.1)"
                }}>
                  <Typography color="error" variant="h6">
                    {error}
                  </Typography>
                </Paper>
              )}

              {users.length === 0 && !loading ? (
                <Paper sx={{
                  p: 6,
                  textAlign: "center",
                  borderRadius: 4,
                  background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
                  width: "100%"
                }}>
                  <PeopleIcon sx={{ fontSize: 80, color: "#ccc", mb: 2 }} />
                  <Typography variant="h5" color="text.secondary" gutterBottom>
                    No users found
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Click "Users" to load the user list
                  </Typography>
                </Paper>
              ) : (
                <Grid container spacing={3}>
                  {users.map((user, index) => {
                    const isAdmin = user.role === "admin";
                    const hasCompany = !!user.entreprise;
                    const hasPhone = !!user.num_tel;

                    return (
                      <Grid
                        item
                        xs={12}
                        sm={6}
                        md={isAdmin ? 6 : (hasCompany && hasPhone ? 6 : 4)}
                        lg={isAdmin ? 4 : (hasCompany || hasPhone ? 4 : 3)}
                        key={user.id}
                      >
                    <Slide direction="up" in={true} timeout={300 + index * 100}>
                      <Card
                        sx={{
                          borderRadius: 4,
                          boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                          bgcolor: "white",
                          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                          position: "relative",
                          overflow: "hidden",
                          height: "100%",
                          minHeight: isAdmin ? "340px" : (hasCompany || hasPhone ? "320px" : "280px"),
                          "&:hover": {
                            transform: "translateY(-12px) scale(1.02)",
                            boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                          },
                          "&::before": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            height: "4px",
                            background: isAdmin
                              ? "linear-gradient(90deg, #f093fb, #f5576c)"
                              : "linear-gradient(90deg, #4facfe, #00f2fe)",
                          },
                          "&::after": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            right: 0,
                            width: "60px",
                            height: "60px",
                            background: isAdmin
                              ? "linear-gradient(135deg, #f093fb, #f5576c)"
                              : "linear-gradient(135deg, #4facfe, #00f2fe)",
                            borderRadius: "0 0 0 60px",
                            opacity: 0.1,
                          },
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          {}
                          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                            <Avatar
                              sx={{
                                width: 64,
                                height: 64,
                                background: isAdmin
                                  ? "linear-gradient(135deg, #f093fb, #f5576c)"
                                  : "linear-gradient(135deg, #4facfe, #00f2fe)",
                                mr: 2,
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                              }}
                            >
                              {user.first_name[0]}{user.last_name[0]}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="h6" fontWeight="bold" sx={{ color: "#1e3c72", mb: 0.5 }}>
                                {user.first_name} {user.last_name}
                              </Typography>
                              <Chip
                                label={user.role.toUpperCase()}
                                size="small"
                                icon={isAdmin ? <AdminIcon /> : <PersonIcon />}
                                sx={{
                                  background: isAdmin
                                    ? "linear-gradient(45deg, #f093fb, #f5576c)"
                                    : "linear-gradient(45deg, #4facfe, #00f2fe)",
                                  color: "white",
                                  fontWeight: "bold",
                                  fontSize: "0.75rem",
                                  "& .MuiChip-icon": { color: "white" },
                                }}
                              />
                            </Box>
                          </Box>

                          {}
                          <Box sx={{ mb: 3, flex: 1 }}>
                            <Box sx={{
                              display: "flex",
                              alignItems: "center",
                              mb: 1.5,
                              p: 1.5,
                              borderRadius: 2,
                              bgcolor: "#f8fafc",
                            }}>
                              <PersonIcon sx={{ fontSize: 18, color: "#1e3c72", mr: 1.5 }} />
                              <Typography variant="body2" fontWeight="medium" sx={{ color: "#1e3c72" }}>
                                @{user.username}
                              </Typography>
                            </Box>
                            <Box sx={{
                              display: "flex",
                              alignItems: "center",
                              mb: 1.5,
                              p: 1.5,
                              borderRadius: 2,
                              bgcolor: "#f8fafc",
                            }}>
                              <EmailIcon sx={{ fontSize: 18, color: "#1e3c72", mr: 1.5 }} />
                              <Typography
                                variant="body2"
                                fontWeight="medium"
                                sx={{
                                  color: "#1e3c72",
                                  wordBreak: "break-all",
                                  fontSize: "0.85rem"
                                }}
                              >
                                {user.email}
                              </Typography>
                            </Box>
                            {hasPhone && (
                              <Box sx={{
                                display: "flex",
                                alignItems: "center",
                                mb: 1.5,
                                p: 1.5,
                                borderRadius: 2,
                                bgcolor: "#f0f9ff",
                                border: "1px solid #e0f2fe",
                              }}>
                                <PhoneIcon sx={{ fontSize: 18, color: "#0288d1", mr: 1.5 }} />
                                <Typography variant="body2" fontWeight="medium" sx={{ color: "#0288d1" }}>
                                  {user.num_tel}
                                </Typography>
                              </Box>
                            )}
                            {hasCompany && (
                              <Box sx={{
                                display: "flex",
                                alignItems: "center",
                                mb: 1.5,
                                p: 1.5,
                                borderRadius: 2,
                                bgcolor: "#f3e5f5",
                                border: "1px solid #e1bee7",
                              }}>
                                <BusinessIcon sx={{ fontSize: 18, color: "#8e24aa", mr: 1.5 }} />
                                <Typography variant="body2" fontWeight="medium" sx={{ color: "#8e24aa" }}>
                                  {user.entreprise}
                                </Typography>
                              </Box>
                            )}
                          </Box>

                          {}
                          <Box sx={{ display: "flex", gap: 1 }}>
                            <Button
                              size="small"
                              variant="contained"
                              startIcon={<EditIcon />}
                              onClick={() => handleEdit(user)}
                              sx={{
                                flex: 1,
                                borderRadius: 2,
                                background: "linear-gradient(45deg, #1e3c72, #2a5298)",
                                "&:hover": {
                                  background: "linear-gradient(45deg, #2a5298, #1e3c72)",
                                  transform: "scale(1.05)",
                                },
                                transition: "all 0.2s ease",
                              }}
                            >
                              Edit
                            </Button>
                            <IconButton
                              size="small"
                              onClick={() => handleDelete(user.id)}
                              sx={{
                                color: "#f44336",
                                bgcolor: "rgba(244, 67, 54, 0.1)",
                                "&:hover": {
                                  bgcolor: "#f44336",
                                  color: "white",
                                  transform: "scale(1.1)",
                                },
                                transition: "all 0.2s ease",
                              }}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        </CardContent>
                      </Card>
                    </Slide>
                      </Grid>
                    );
                  })}
                </Grid>
              )}
            </Box>
          </Fade>
        )}

        {}
        {activeTab === "rooms" && (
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
                <Box sx={{ position: "relative", zIndex: 1 }}>
                  <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                    Room Management
                  </Typography>
                  <Typography variant="h6" sx={{ opacity: 0.9 }}>
                    {rooms.length} rooms available in the company
                  </Typography>
                </Box>
              </Paper>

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
              <Box sx={{ mb: 3, display: "flex", justifyContent: "flex-end" }}>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => handleOpenRoomDialog()}
                  sx={{
                    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
                    borderRadius: 3,
                    px: 3,
                    py: 1.5,
                    textTransform: "none",
                    fontWeight: "bold",
                    boxShadow: "0 4px 12px rgba(30, 60, 114, 0.3)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #2a5298 0%, #1e3c72 100%)",
                      transform: "translateY(-1px)",
                      boxShadow: "0 6px 16px rgba(30, 60, 114, 0.4)",
                    },
                  }}
                >
                  Add Room
                </Button>
              </Box>

              {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                  <CircularProgress size={48} sx={{ color: "#1e3c72" }} />
                </Box>
              ) : (
                <Grid container spacing={2}>
                  {rooms.map((room) => (
                    <Grid item xs={12} sm={6} lg={4} xl={3} key={room.id}>
                      <Card sx={{
                        height: "100%",
                        borderRadius: 2,
                        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                        },
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        maxHeight: "320px"
                      }}>
                        {}
                        {room.image && (
                          <Box
                            component="img"
                            src={room.image}
                            alt={room.name}
                            sx={{
                              width: "100%",
                              height: 120,
                              objectFit: "cover",
                            }}
                          />
                        )}

                        <CardContent sx={{ p: 2, flex: 1, display: "flex", flexDirection: "column" }}>
                          {}
                          <Box sx={{ mb: 1.5 }}>
                            <Typography variant="h6" fontWeight="bold" sx={{ mb: 0.5, fontSize: "1rem" }}>
                              {room.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.8rem" }}>
                              📍 {room.location}
                            </Typography>
                          </Box>

                          {}
                          <Box sx={{ display: "flex", gap: 0.5, mb: 1.5, flexWrap: "wrap" }}>
                            <Chip
                              label={`👥 ${room.capacity}`}
                              size="small"
                              sx={{
                                bgcolor: "#e3f2fd",
                                color: "#1976d2",
                                fontWeight: "600",
                                fontSize: "0.7rem",
                                height: "20px",
                              }}
                            />
                            <Chip
                              label={`🏢 Floor ${room.floor}`}
                              size="small"
                              sx={{
                                bgcolor: "#f3e5f5",
                                color: "#8e24aa",
                                fontWeight: "600",
                                fontSize: "0.7rem",
                                height: "20px",
                              }}
                            />
                            <Chip
                              label={room.room_type === 'meeting' ? '🤝 Meeting' :
                                    room.room_type === 'conference' ? '🎤 Conference' :
                                    room.room_type === 'training' ? '📚 Training' :
                                    room.room_type === 'office' ? '💼 Office' : '☕ Break Room'}
                              size="small"
                              sx={{
                                bgcolor: "#e8f5e8",
                                color: "#2e7d32",
                                fontWeight: "600",
                                fontSize: "0.7rem",
                                height: "20px",
                              }}
                            />
                          </Box>

                          {}
                          {room.amenities && (
                            <Typography variant="body2" color="text.secondary" sx={{
                              fontSize: "0.75rem",
                              display: "-webkit-box",
                              WebkitLineClamp: 1,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                              mb: 1.5,
                              flex: 1,
                            }}>
                              <strong>🔧</strong> {room.amenities}
                            </Typography>
                          )}

                          {}
                          <Box sx={{ mt: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                            <Chip
                              label={room.availability ? "✅ Available" : "🔴 Occupied"}
                              size="small"
                              sx={{
                                bgcolor: room.availability ? "#e8f5e8" : "#ffebee",
                                color: room.availability ? "#2e7d32" : "#c62828",
                                fontWeight: "bold",
                                fontSize: "0.7rem",
                                height: "20px",
                              }}
                            />
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.7rem" }}>
                              ID: {room.id}
                            </Typography>
                          </Box>

                          {}
                          <Box sx={{ display: "flex", gap: 1, justifyContent: "space-between" }}>
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<VisibilityIcon />}
                              sx={{
                                borderRadius: 2,
                                flex: 1,
                                fontSize: "0.7rem",
                                py: 0.5,
                                borderColor: "#1e3c72",
                                color: "#1e3c72",
                                "&:hover": {
                                  borderColor: "#2a5298",
                                  bgcolor: "rgba(30, 60, 114, 0.05)",
                                }
                              }}
                            >
                              View
                            </Button>
                            <IconButton
                              onClick={() => handleOpenRoomDialog(room)}
                              size="small"
                              sx={{
                                color: "#1e3c72",
                                "&:hover": {
                                  bgcolor: "rgba(30, 60, 114, 0.1)",
                                  transform: "scale(1.1)",
                                },
                                transition: "all 0.2s ease",
                              }}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              onClick={() => handleDeleteRoom(room.id)}
                              size="small"
                              sx={{
                                color: "#f44336",
                                "&:hover": {
                                  bgcolor: "rgba(244, 67, 54, 0.1)",
                                  transform: "scale(1.1)",
                                },
                                transition: "all 0.2s ease",
                              }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </Fade>
        )}

        {}
        {activeTab === "reservations" && (
          <Fade in={true} timeout={500}>
            <Box>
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

              {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                  <CircularProgress size={48} sx={{ color: "#1e3c72" }} />
                </Box>
              ) : (
                <Grid container spacing={3}>
                  {reservations.map((reservation) => (
                    <Grid item xs={12} md={6} key={reservation.id}>
                      <Card sx={{
                        borderRadius: 4,
                        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-4px)",
                          boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
                        }
                      }}>
                        <CardContent sx={{ p: 3 }}>
                          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <ReservationIcon sx={{ fontSize: 24, color: "#1e3c72", mr: 1.5 }} />
                              <Box>
                                <Typography variant="h6" fontWeight="bold">
                                  {reservation.room_name}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  {reservation.first_name} {reservation.last_name}
                                </Typography>
                              </Box>
                            </Box>
                            <Chip
                              label={reservation.status.toUpperCase()}
                              size="small"
                              sx={{
                                bgcolor: reservation.status === "confirmed" ? "#e8f5e8" :
                                        reservation.status === "pending" ? "#fff3e0" : "#ffebee",
                                color: reservation.status === "confirmed" ? "#2e7d32" :
                                       reservation.status === "pending" ? "#f57c00" : "#c62828",
                                fontWeight: "bold",
                              }}
                            />
                          </Box>

                          <Typography variant="body2" sx={{ mb: 1 }}>
                            <strong>Start:</strong> {new Date(reservation.start_time).toLocaleString()}
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            <strong>End:</strong> {new Date(reservation.end_time).toLocaleString()}
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 2 }}>
                            <strong>Purpose:</strong> {reservation.purpose || "No purpose specified"}
                          </Typography>

                          <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
                            {reservation.status === "pending" && (
                              <Button
                                size="small"
                                variant="contained"
                                sx={{
                                  bgcolor: "#4caf50",
                                  "&:hover": { bgcolor: "#45a049" },
                                  borderRadius: 2,
                                }}
                                onClick={() => {
                                  console.log("Confirm reservation", reservation.id);
                                }}
                              >
                                Confirm
                              </Button>
                            )}
                            {reservation.status !== "cancelled" && (
                              <Button
                                size="small"
                                variant="outlined"
                                sx={{
                                  color: "#f44336",
                                  borderColor: "#f44336",
                                  "&:hover": {
                                    bgcolor: "#f44336",
                                    color: "white",
                                  },
                                  borderRadius: 2,
                                }}
                                onClick={() => {
                                  console.log("Cancel reservation", reservation.id);
                                }}
                              >
                                Cancel
                              </Button>
                            )}
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </Fade>
        )}

        {/* Modern Edit User Dialog */}
        <Dialog
          open={!!editingUser}
          onClose={() => setEditingUser(null)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
              boxShadow: "0 24px 48px rgba(0,0,0,0.2)",
              overflow: "hidden",
            }
          }}
        >
          <Box sx={{
            background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
            color: "white",
            p: 3,
            display: "flex",
            alignItems: "center",
            gap: 2
          }}>
            <Avatar sx={{ bgcolor: "rgba(255,255,255,0.2)" }}>
              <EditIcon />
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight="bold">
                Edit User
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Update user information and permissions
              </Typography>
            </Box>
          </Box>

          <DialogContent sx={{ p: 4 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="First Name"
                  value={editData.first_name || ""}
                  onChange={(e) => setEditData({ ...editData, first_name: e.target.value })}
                  fullWidth
                  variant="outlined"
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
                  label="Last Name"
                  value={editData.last_name || ""}
                  onChange={(e) => setEditData({ ...editData, last_name: e.target.value })}
                  fullWidth
                  variant="outlined"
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
                  label="Username"
                  value={editData.username || ""}
                  onChange={(e) => setEditData({ ...editData, username: e.target.value })}
                  fullWidth
                  variant="outlined"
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
                  label="Email"
                  value={editData.email || ""}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  fullWidth
                  variant="outlined"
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
                <FormControl fullWidth>
                  <InputLabel>Role</InputLabel>
                  <Select
                    value={editData.role || ""}
                    onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                    label="Role"
                    sx={{
                      borderRadius: 2,
                      "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#1e3c72" },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#1e3c72" },
                    }}
                  >
                    <MenuItem value="user">Regular User</MenuItem>
                    <MenuItem value="admin">Administrator</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Phone"
                  value={editData.num_tel || ""}
                  onChange={(e) => setEditData({ ...editData, num_tel: e.target.value })}
                  fullWidth
                  variant="outlined"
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
                  label="Company"
                  value={editData.entreprise || ""}
                  onChange={(e) => setEditData({ ...editData, entreprise: e.target.value })}
                  fullWidth
                  variant="outlined"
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

          <DialogActions sx={{ p: 3, bgcolor: "#f8fafc" }}>
            <Button
              onClick={() => setEditingUser(null)}
              sx={{
                borderRadius: 2,
                px: 3,
                color: "#666",
                "&:hover": { bgcolor: "#e0e0e0" }
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              sx={{
                borderRadius: 2,
                px: 4,
                background: "linear-gradient(45deg, #1e3c72, #2a5298)",
                "&:hover": {
                  background: "linear-gradient(45deg, #2a5298, #1e3c72)",
                  transform: "scale(1.05)",
                },
                transition: "all 0.2s ease",
              }}
            >
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>

        {}
        <Dialog
          open={openRoomDialog}
          onClose={handleCloseRoomDialog}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
              boxShadow: "0 24px 48px rgba(0,0,0,0.2)",
              overflow: "hidden",
            }
          }}
        >
          <Box sx={{
            background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
            color: "white",
            p: 3,
            display: "flex",
            alignItems: "center",
            gap: 2
          }}>
            <Avatar sx={{ bgcolor: "rgba(255,255,255,0.2)" }}>
              {editingRoom ? <EditIcon /> : <AddIcon />}
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight="bold">
                {editingRoom ? "Edit Room" : "Add Room"}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                {editingRoom ? "Update room information" : "Create a new meeting room"}
              </Typography>
            </Box>
          </Box>

          <DialogContent sx={{ p: 3 }}>
            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Room Name"
                  value={roomFormData.name}
                  onChange={(e) => setRoomFormData({ ...roomFormData, name: e.target.value })}
                  fullWidth
                  required
                  variant="outlined"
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
                  label="Capacity"
                  type="number"
                  value={roomFormData.capacity}
                  onChange={(e) => setRoomFormData({ ...roomFormData, capacity: e.target.value })}
                  fullWidth
                  required
                  variant="outlined"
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
                  label="Floor"
                  type="number"
                  value={roomFormData.floor}
                  onChange={(e) => setRoomFormData({ ...roomFormData, floor: e.target.value })}
                  fullWidth
                  required
                  variant="outlined"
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
                <FormControl fullWidth required variant="outlined">
                  <InputLabel>Room Type</InputLabel>
                  <Select
                    value={roomFormData.room_type}
                    onChange={(e) => setRoomFormData({ ...roomFormData, room_type: e.target.value })}
                    label="Room Type"
                    sx={{
                      borderRadius: 2,
                      "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#1e3c72" },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#1e3c72" },
                    }}
                  >
                    <MenuItem value="meeting">🤝 Meeting</MenuItem>
                    <MenuItem value="conference">🎤 Conference</MenuItem>
                    <MenuItem value="training">📚 Training</MenuItem>
                    <MenuItem value="office">💼 Office</MenuItem>
                    <MenuItem value="break_room">☕ Break Room</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Location"
                  value={roomFormData.location}
                  onChange={(e) => setRoomFormData({ ...roomFormData, location: e.target.value })}
                  fullWidth
                  variant="outlined"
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
                  label="Amenities"
                  value={roomFormData.amenities}
                  onChange={(e) => setRoomFormData({ ...roomFormData, amenities: e.target.value })}
                  fullWidth
                  multiline
                  rows={2}
                  variant="outlined"
                  placeholder="Ex: Projector, Whiteboard, Audio system..."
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
                  label="Image URL"
                  value={roomFormData.image}
                  onChange={(e) => setRoomFormData({ ...roomFormData, image: e.target.value })}
                  fullWidth
                  variant="outlined"
                  placeholder="https://example.com/image.jpg"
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
                <FormControlLabel
                  control={
                    <Switch
                      checked={roomFormData.availability}
                      onChange={(e) => setRoomFormData({ ...roomFormData, availability: e.target.checked })}
                      sx={{
                        "& .MuiSwitch-switchBase.Mui-checked": {
                          color: "#1e3c72",
                        },
                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                          backgroundColor: "#1e3c72",
                        },
                      }}
                    />
                  }
                  label="Room Available"
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button
              onClick={handleCloseRoomDialog}
              variant="outlined"
              sx={{
                borderRadius: 3,
                px: 3,
                borderColor: "#1e3c72",
                color: "#1e3c72",
                "&:hover": {
                  borderColor: "#2a5298",
                  bgcolor: "rgba(30, 60, 114, 0.05)",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleRoomSubmit}
              variant="contained"
              sx={{
                borderRadius: 3,
                px: 4,
                background: "linear-gradient(45deg, #1e3c72, #2a5298)",
                "&:hover": {
                  background: "linear-gradient(45deg, #2a5298, #1e3c72)",
                  transform: "scale(1.05)",
                },
                transition: "all 0.2s ease",
              }}
            >
              {editingRoom ? "Update Room" : "Create Room"}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
