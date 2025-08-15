import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Paper,
  Avatar,
  Chip,
  Button,
  Fade,
  Slide,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  TextField,
} from "@mui/material";
import {
  MeetingRoom as RoomIcon,
  Schedule as ScheduleIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
  EventAvailable as EventIcon,
  Business as BusinessIcon,
} from "@mui/icons-material";

import Navbar from "../components/navbar";
import axios from "axios";

const UserDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [bookingData, setBookingData] = useState({
    start_time: "",
    end_time: "",
    purpose: "",
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = currentUser.role === "admin";

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleBookRoom = async () => {
    if (!selectedRoom || !bookingData.start_time || !bookingData.end_time) {
      setMessage({ type: "error", text: "Please fill in all required fields" });
      return;
    }

    setBookingLoading(true);
    try {
      const token = localStorage.getItem("accessToken");
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.post("http://localhost:3000/reservations", {
        room_id: selectedRoom.id,
        start_time: bookingData.start_time,
        end_time: bookingData.end_time,
        purpose: bookingData.purpose,
      }, config);

      setMessage({ type: "success", text: "Room booked successfully!" });
      setSelectedRoom(null);
      setBookingData({ start_time: "", end_time: "", purpose: "" });
      fetchRooms(); 
    } catch (error: any) {
      console.error("Error booking room:", error);
      setMessage({
        type: "error",
        text: error.response?.data?.error || "Failed to book room"
      });
    } finally {
      setBookingLoading(false);
    }
  };

  const fetchRooms = async () => {
    try {
      const response = await axios.get("http://localhost:3000/rooms");
      const roomsData = response.data.map((room: any) => ({
        id: room.id,
        name: room.name,
        capacity: room.capacity || room.size, 
        available: room.availability,
        equipment: (room.amenities || room.equipments) ? (room.amenities || room.equipments).split(", ") : [],
        location: room.location,
        description: room.description,
        image: room.image,
        total_reservations: room.total_reservations || 0,
        upcoming_reservations: room.upcoming_reservations || 0,
      }));
      setRooms(roomsData);
    } catch (error) {
      console.error("Error fetching rooms:", error);
      const placeholderRooms = [
        { id: 1, name: "Conference Room A", capacity: 10, available: true, equipment: ["Projector", "Whiteboard"] },
        { id: 2, name: "Meeting Room B", capacity: 6, available: false, equipment: ["TV Screen", "Conference Phone"] },
        { id: 3, name: "Boardroom", capacity: 15, available: true, equipment: ["Projector", "Whiteboard", "Video Conference"] },
      ];
      setRooms(placeholderRooms);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <Box sx={{
        pt: 12,
        pb: 6,
        px: { xs: 2, md: 6 },
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh"
      }}>
        <Fade in={true} timeout={500}>
          <Box>
            {/* Welcome Header */}
            <Paper sx={{
              p: 4,
              mb: 4,
              borderRadius: 4,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              position: "relative",
              overflow: "hidden",
            }}>
              <Box sx={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    background: "rgba(255,255,255,0.2)",
                    fontSize: "2rem",
                    fontWeight: "bold",
                  }}
                >
                  {currentUser.username ? currentUser.username[0].toUpperCase() : "U"}
                </Avatar>
                <Box>
                  <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                    Welcome back, {currentUser.username}!
                  </Typography>
                  <Typography variant="h6" sx={{ opacity: 0.9, mb: 1 }}>
                    Ready to book your next meeting room?
                  </Typography>
                  <Chip
                    label={isAdmin ? "Administrator" : "User"}
                    icon={isAdmin ? <AdminIcon /> : <PersonIcon />}
                    sx={{
                      bgcolor: "rgba(255,255,255,0.2)",
                      color: "white",
                      fontWeight: "bold",
                    }}
                  />
                </Box>
              </Box>
            </Paper>

            {}
            {message && (
              <Alert
                severity={message.type}
                sx={{ mb: 3, borderRadius: 2 }}
                onClose={() => setMessage(null)}
              >
                {message.text}
              </Alert>
            )}

            {}
            <Grid container spacing={3} sx={{ mb: 4 }}>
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
                        <Typography variant="h4" fontWeight="bold">{rooms.length}</Typography>
                        <Typography variant="body2">Total Rooms</Typography>
                      </Box>
                      <RoomIcon sx={{ fontSize: 40, opacity: 0.8 }} />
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
                          {rooms.filter((room: any) => room.available).length}
                        </Typography>
                        <Typography variant="body2">Available</Typography>
                      </Box>
                      <EventIcon sx={{ fontSize: 40, opacity: 0.8 }} />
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
                          {rooms.filter((room: any) => !room.available).length}
                        </Typography>
                        <Typography variant="body2">Occupied</Typography>
                      </Box>
                      <ScheduleIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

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
                        <Typography variant="h4" fontWeight="bold">0</Typography>
                        <Typography variant="body2">My Bookings</Typography>
                      </Box>
                      <BusinessIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Rooms Section */}
            <Paper sx={{ p: 3, borderRadius: 4, boxShadow: "0 8px 32px rgba(0,0,0,0.1)" }}>
              <Typography variant="h5" fontWeight="bold" sx={{ color: "#1e3c72", mb: 3 }}>
                Available Meeting Rooms
              </Typography>

              {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                  <CircularProgress size={48} sx={{ color: "#1e3c72" }} />
                </Box>
              ) : (
                <Grid container spacing={3}>
                  {rooms.map((room: any, index) => (
                    <Grid item xs={12} sm={6} md={4} key={room.id}>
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
                              background: room.available
                                ? "linear-gradient(90deg, #4caf50, #66bb6a)"
                                : "linear-gradient(90deg, #f44336, #ef5350)",
                            },
                          }}
                        >
                          <CardContent sx={{ p: 3 }}>
                            {/* Room Header */}
                            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                              <Typography variant="h6" fontWeight="bold" sx={{ color: "#1e3c72" }}>
                                {room.name}
                              </Typography>
                              <Chip
                                label={room.available ? "Available" : "Occupied"}
                                size="small"
                                sx={{
                                  bgcolor: room.available ? "#4caf50" : "#f44336",
                                  color: "white",
                                  fontWeight: "bold",
                                }}
                              />
                            </Box>

                            {}
                            <Box sx={{ mb: 3 }}>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                <strong>Capacity:</strong> {room.capacity} people
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                <strong>Equipment:</strong> {room.equipment.join(", ")}
                              </Typography>
                            </Box>

                            {}
                            <Button
                              variant="contained"
                              fullWidth
                              disabled={!room.available}
                              onClick={() => room.available && setSelectedRoom(room)}
                              sx={{
                                borderRadius: 3,
                                py: 1.5,
                                background: room.available
                                  ? "linear-gradient(45deg, #4caf50, #66bb6a)"
                                  : "linear-gradient(45deg, #bdbdbd, #9e9e9e)",
                                "&:hover": room.available ? {
                                  background: "linear-gradient(45deg, #66bb6a, #4caf50)",
                                  transform: "scale(1.05)",
                                  boxShadow: "0 8px 24px rgba(76, 175, 80, 0.3)",
                                } : {},
                                transition: "all 0.2s ease",
                              }}
                            >
                              {room.available ? "Book Now" : "Unavailable"}
                            </Button>
                          </CardContent>
                        </Card>
                      </Slide>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Paper>

            {}
            <Dialog
              open={!!selectedRoom}
              onClose={() => setSelectedRoom(null)}
              maxWidth="sm"
              fullWidth
              PaperProps={{
                sx: {
                  borderRadius: 4,
                  boxShadow: "0 24px 48px rgba(0,0,0,0.2)",
                }
              }}
            >
              <DialogTitle sx={{
                background: "linear-gradient(135deg, #4caf50, #66bb6a)",
                color: "white",
                textAlign: "center"
              }}>
                <RoomIcon sx={{ mr: 1 }} />
                Book Meeting Room
              </DialogTitle>
              <DialogContent sx={{ p: 4 }}>
                {selectedRoom && (
                  <Box>
                    <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, color: "#1e3c72", textAlign: "center" }}>
                      {selectedRoom.name}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 1, textAlign: "center" }}>
                      Capacity: {selectedRoom.capacity} people
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3, textAlign: "center" }}>
                      Equipment: {selectedRoom.equipment.join(", ")}
                    </Typography>

                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Start Date & Time"
                          type="datetime-local"
                          value={bookingData.start_time}
                          onChange={(e) => setBookingData({ ...bookingData, start_time: e.target.value })}
                          fullWidth
                          required
                          InputLabelProps={{ shrink: true }}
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
                          label="End Date & Time"
                          type="datetime-local"
                          value={bookingData.end_time}
                          onChange={(e) => setBookingData({ ...bookingData, end_time: e.target.value })}
                          fullWidth
                          required
                          InputLabelProps={{ shrink: true }}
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
                          label="Purpose (Optional)"
                          value={bookingData.purpose}
                          onChange={(e) => setBookingData({ ...bookingData, purpose: e.target.value })}
                          fullWidth
                          multiline
                          rows={2}
                          placeholder="Meeting purpose or description..."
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
                  </Box>
                )}
              </DialogContent>
              <DialogActions sx={{ p: 3, justifyContent: "space-between" }}>
                <Button
                  onClick={() => {
                    setSelectedRoom(null);
                    setBookingData({ start_time: "", end_time: "", purpose: "" });
                    setMessage(null);
                  }}
                  sx={{
                    borderRadius: 2,
                    px: 4,
                    color: "#666",
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  onClick={handleBookRoom}
                  disabled={bookingLoading || !bookingData.start_time || !bookingData.end_time}
                  sx={{
                    borderRadius: 2,
                    px: 4,
                    background: "linear-gradient(45deg, #4caf50, #66bb6a)",
                    "&:hover": {
                      background: "linear-gradient(45deg, #66bb6a, #4caf50)",
                    },
                    "&:disabled": {
                      background: "#ccc",
                    },
                  }}
                >
                  {bookingLoading ? <CircularProgress size={20} color="inherit" /> : "Confirm Booking"}
                </Button>
              </DialogActions>
            </Dialog>
          </Box>
        </Fade>
      </Box>
    </>
  );
};

export default UserDashboard;
