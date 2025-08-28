import React, { useState, useEffect, use } from "react";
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
  TextField,
  CardActionArea,
  Pagination,
} from "@mui/material";
import RoomCalendar from '../components/RoomCalendar';
import Swal from 'sweetalert2';
import {
  MeetingRoom as RoomIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
  Business as BusinessIcon,
} from "@mui/icons-material";

import Navbar from "../components/navbar";
import axios from "axios";

const UserDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState<any[]>([]);
  const [userBookings, setUserBookings] = useState<any[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [bookingData, setBookingData] = useState({
    start_time: "",
    end_time: "",
    purpose: "",
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [activeView, setActiveView] = useState<"all" | "bookings" | "canceled-bookings">("all");
  const [viewTitle, setViewTitle] = useState("All Meeting Rooms");
  const [canceledBookings, setCanceledBookings] = useState<any[]>([]);
  const [selectedRoomForCalendar, setSelectedRoomForCalendar] = useState<any>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const [calendarEvents, setCalendarEvents] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const itemsPerPage1 = 4;


  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = currentUser.role === "admin";

  useEffect(() => {

    fetchRooms();
    fetchUserBookings();
    fetchCanceledBookings();
  }, []);

  const handleBookRoom = async () => {
    if (!selectedRoom || !bookingData.start_time || !bookingData.end_time) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Information',
        text: 'Please fill in all required fields',
        confirmButtonColor: '#2196f3'
      });
      return;
    }


    const startDate = new Date(bookingData.start_time);
    const endDate = new Date(bookingData.end_time);
    const now = new Date();

    if (startDate >= endDate) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Time Range',
        text: 'End time must be after start time',
        confirmButtonColor: '#2196f3'
      });
      return;
    }

    if (startDate < now) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Date',
        text: 'Cannot book in the past',
        confirmButtonColor: '#2196f3'
      });
      return;
    }

    setBookingLoading(true);

    try {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        Swal.fire({
          icon: 'error',
          title: 'Authentication Required',
          text: 'Please log in to book a room',
          confirmButtonColor: '#2196f3'
        });
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };


      const bookingPayload = {
        room_id: selectedRoom.id,
        start_time: startDate.toISOString(),
        end_time: endDate.toISOString(),
        purpose: bookingData.purpose || "",
      };

      const response = await axios.post("http://localhost:/api/reservations", bookingPayload, config);

      Swal.fire({
        icon: 'success',
        title: 'Booking Successful!',
        text: 'Room booked successfully!',
        confirmButtonColor: '#4caf50'
      });

      setSelectedRoom(null);
      setBookingData({ start_time: "", end_time: "", purpose: "" });

      setTimeout(async () => {
        await fetchRooms();
        await fetchUserBookings();
      }, 500);

    } catch (error: any) {
      console.error("Error booking room:", error);


      let errorMessage = "Failed to book room";

      if (error.response?.status === 401) {
        errorMessage = "Please log in to book a room";
      } else if (error.response?.status === 403) {
        errorMessage = "You don't have permission to book rooms";
      } else if (error.response?.status === 409) {
        errorMessage = "Room is already booked for this time slot";
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }

      Swal.fire({
        icon: 'error',
        title: 'Booking Failed',
        text: errorMessage,
        confirmButtonColor: '#f44336'
      });
    } finally {
      setBookingLoading(false);
    }
  };

  const fetchRooms = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/rooms");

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
        { id: 1, name: "Conference Room A", capacity: 10, available: true, equipment: ["Projector", "Whiteboard"], location: "Floor 1" },
        { id: 2, name: "Meeting Room B", capacity: 6, available: false, equipment: ["TV Screen", "Conference Phone"], location: "Floor 2" },
        { id: 3, name: "Boardroom", capacity: 15, available: true, equipment: ["Projector", "Whiteboard", "Video Conference"], location: "Floor 3" },
      ];
      setRooms(placeholderRooms);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserBookings = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        console.log("No access token found, skipping user bookings fetch");
        setUserBookings([]);
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      const response = await axios.get("http://localhost:3000/api/reservations/user", config);
      const activeBookings = (response.data || []).filter((booking: any) => booking.status !== 'cancelled');
      setUserBookings(activeBookings);
    } catch (error: any) {
      console.error("Error fetching user bookings:", error);
      console.error("Error response:", error.response?.data); 

      if (error.response?.status === 401) {
        console.log("Authentication failed, clearing user bookings");
        
        setUserBookings([]);
      } else {
        setUserBookings([]);
      }
    }
  };

  const fetchCanceledBookings = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        console.log("No access token found, skipping canceled bookings fetch");
        setCanceledBookings([]);
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      console.log("Fetching canceled bookings..."); 
      const response = await axios.get("http://localhost:3000/api/reservations/user", config);
      console.log("Canceled bookings response:", response.data); 

      
      const canceledOnly = (response.data || []).filter((booking: any) => booking.status === 'cancelled');
      setCanceledBookings(canceledOnly);
    } catch (error: any) {
      console.error("Error fetching canceled bookings:", error);
      console.error("Error response:", error.response?.data); 

      if (error.response?.status === 401) {
        console.log("Authentication failed, clearing canceled bookings");
        setCanceledBookings([]);
      } else {
        setCanceledBookings([]);
      }
    }
  };

  const handleViewChange = (view: "all" | "bookings" | "canceled-bookings") => {
    setActiveView(view);
    switch (view) {
      case "all":
        setViewTitle("All Meeting Rooms");
        break;
      case "bookings":
        setViewTitle("My Bookings");
        break;
      case "canceled-bookings":
        setViewTitle("Canceled Bookings");
        fetchCanceledBookings();
        break;
    }
  };

  const getFilteredContent = () => {
    if (activeView === "bookings") {
      return userBookings;
    } else if (activeView === "canceled-bookings") {
      return canceledBookings;
    }

    switch (activeView) {
      case "all":
      default:
        return rooms;
    }
  };

  const fetchRoomReservations = async (roomId: number) => {
    try {
      const token = localStorage.getItem("accessToken");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      console.log(`Fetching reservations for room ${roomId}...`);
      const response = await axios.get(`http://localhost:3000/api/reservations/room/${roomId}`, config);
      console.log("Room reservations response:", response.data);

      const reservations = response.data || [];

      const events = reservations.map((reservation: any) => ({
        id: reservation.id,
        title: `${reservation.first_name} ${reservation.last_name}${reservation.purpose ? ` - ${reservation.purpose}` : ''}`,
        start: new Date(reservation.start_time),
        end: new Date(reservation.end_time),
        resource: {
          status: reservation.status,
          user: `${reservation.first_name} ${reservation.last_name}`,
          purpose: reservation.purpose,
          username: reservation.username
        }
      }));

      setCalendarEvents(events);
    } catch (error: any) {
      console.error("Error fetching room reservations:", error);
      setCalendarEvents([]);
    }
  };

  const handleCheckAvailability = async (room: any) => {
    setSelectedRoomForCalendar(room);
    setCalendarOpen(true);
    await fetchRoomReservations(room.id);
  };

  const handleCloseCalendar = () => {
    setCalendarOpen(false);
    setSelectedRoomForCalendar(null);
    setCalendarEvents([]);
  };

  const handleBookingSuccess = () => {
    Swal.fire({
      icon: 'success',
      title: 'Booking created !',
      text: 'booking created successfully and is awaiting admin approval',
      confirmButtonColor: '#4caf50'
    });
    fetchRooms();
    fetchUserBookings();
    if (selectedRoomForCalendar) {
      fetchRoomReservations(selectedRoomForCalendar.id);
    }
  };

  const handleCancelBooking = async (bookingId: number, roomName: string) => {
    const result = await Swal.fire({
      title: 'Cancel Booking?',
      text: `Are you sure you want to cancel your booking for ${roomName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#f44336',
      cancelButtonColor: '#2196f3',
      confirmButtonText: 'Yes, cancel it!',
      cancelButtonText: 'Keep booking'
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem("accessToken");

        if (!token) {
          Swal.fire({
            icon: 'error',
            title: 'Authentication Required',
            text: 'Please log in to cancel bookings',
            confirmButtonColor: '#2196f3'
          });
          return;
        }

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        };

        await axios.delete(`http://localhost:3000/api/reservations/${bookingId}`, config);

        Swal.fire({
          icon: 'success',
          title: 'Booking Cancelled!',
          text: 'Your booking has been successfully cancelled.',
          confirmButtonColor: '#4caf50'
        });

        fetchRooms();
        fetchUserBookings();

        if (selectedRoomForCalendar) {
          fetchRoomReservations(selectedRoomForCalendar.id);
        }

      } catch (error: any) {
        console.error("Error cancelling booking:", error);

        let errorMessage = "Failed to cancel booking";
        if (error.response?.status === 401) {
          errorMessage = "Please log in to cancel bookings";
        } else if (error.response?.status === 403) {
          errorMessage = "You don't have permission to cancel this booking";
        } else if (error.response?.status === 404) {
          errorMessage = "Booking not found";
        } else if (error.response?.data?.error) {
          errorMessage = error.response.data.error;
        }

        Swal.fire({
          icon: 'error',
          title: 'Cancellation Failed',
          text: errorMessage,
          confirmButtonColor: '#f44336'
        });
      }
    }
  };
  const paginatedTR = getFilteredContent().slice(
  (currentPage - 1) * itemsPerPage1,
  currentPage * itemsPerPage1
  );
  const totalPages = Math.ceil(getFilteredContent().length / itemsPerPage);

  const paginatedCanceledBookings = canceledBookings.slice(
  (currentPage - 1) * itemsPerPage,
  currentPage * itemsPerPage
  );

  const paginatedUS = userBookings.slice(
  (currentPage - 1) * itemsPerPage,
  currentPage * itemsPerPage
  );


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
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                  color: "white",
                  borderRadius: 3,
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-8px)", cursor: "pointer" }
                }}>
                  <CardActionArea onClick={() => handleViewChange("all")}>
                    <CardContent>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <Box>
                          <Typography variant="h4" fontWeight="bold">{rooms.length}</Typography>
                          <Typography variant="body2">Total Rooms</Typography>
                        </Box>
                        <RoomIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                      </Box>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>





              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  borderRadius: 3,
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-8px)", cursor: "pointer" }
                }}>
                  <CardActionArea onClick={() => handleViewChange("bookings")}>
                    <CardContent>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <Box>
                          <Typography variant="h4" fontWeight="bold">{userBookings.length}</Typography>
                          <Typography variant="body2">My Bookings</Typography>
                        </Box>
                        <BusinessIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                      </Box>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: "linear-gradient(135deg, #f44336 0%, #e57373 100%)",
                  color: "white",
                  borderRadius: 3,
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-8px)", cursor: "pointer" }
                }}>
                  <CardActionArea onClick={() => handleViewChange("canceled-bookings")}>
                    <CardContent>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <Box>
                          <Typography variant="h4" fontWeight="bold">{canceledBookings.length}</Typography>
                          <Typography variant="body2">Canceled</Typography>
                        </Box>
                        <PersonIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                      </Box>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            </Grid>


            <Paper sx={{ p: 3, borderRadius: 4, boxShadow: "0 8px 32px rgba(0,0,0,0.1)" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Box>
                  <Typography variant="h5" fontWeight="bold" sx={{ color: "#1e3c72" }}>
                    {viewTitle}
                  </Typography>
                  {activeView === "bookings" && (
                    <Typography variant="caption" sx={{ color: "#666", display: "block" }}>
                      Debug: {userBookings.length} bookings found
                    </Typography>
                  )}
                </Box>
                <Box sx={{ display: "flex", gap: 2 }}>
                  {activeView === "bookings" && (
                    <Button
                      variant="outlined"
                      onClick={fetchUserBookings}
                      sx={{
                        borderColor: "#4caf50",
                        color: "#4caf50",
                        "&:hover": {
                          borderColor: "#66bb6a",
                          bgcolor: "rgba(76, 175, 80, 0.05)",
                        },
                      }}
                    >
                      🔄 Refresh Bookings
                    </Button>
                  )}
                  {activeView !== "all" && (
                    <Button
                      variant="outlined"
                      onClick={() => handleViewChange("all")}
                      sx={{
                        borderColor: "#1e3c72",
                        color: "#1e3c72",
                        "&:hover": {
                          borderColor: "#2a5298",
                          bgcolor: "rgba(30, 60, 114, 0.05)",
                        },
                      }}
                    >
                      ← Back to All Rooms
                    </Button>
                  )}
                </Box>
              </Box>

              {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                  <CircularProgress size={48} sx={{ color: "#1e3c72" }} />
                </Box>
              ) : activeView === "bookings" ? (

                <Grid container spacing={3}>
                  {userBookings.length === 0 ? (
                    <Grid item xs={12}>
                      <Box sx={{ textAlign: "center", py: 8 }}>
                        <BusinessIcon sx={{ fontSize: 80, color: "#ccc", mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          No bookings found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          You haven't made any room reservations yet.
                        </Typography>
                      </Box>
                    </Grid>
                  ) : (
                    paginatedUS.map((booking: any, index) => (
                      <Grid item xs={12} sm={6} md={4} key={booking.id}>
                        <Slide direction="up" in={true} timeout={300 + index * 100}>
                          <Card sx={{
                            borderRadius: 4,
                            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                            transition: "all 0.3s ease",
                            "&:hover": { transform: "translateY(-4px)", boxShadow: "0 16px 48px rgba(0,0,0,0.15)" }
                          }}>
                            <CardContent sx={{ p: 3 }}>
                              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                                <Typography variant="h6" fontWeight="bold" sx={{ color: "#1e3c72" }}>
                                  {booking.room_name}
                                </Typography>
                                <Chip
                                  label={booking.status?.toUpperCase() || "PENDING"}
                                  size="small"
                                  sx={{
                                    bgcolor: booking.status === "confirmed" ? "#4caf50" :
                                            booking.status === "cancelled" ? "#f44336" : "#ff9800",
                                    color: "white",
                                    fontWeight: "bold",
                                  }}
                                />
                              </Box>
                              <Typography variant="body2" sx={{ mb: 1 }}>
                                <strong>Start:</strong> {new Date(booking.start_time).toLocaleString()}
                              </Typography>
                              <Typography variant="body2" sx={{ mb: 1 }}>
                                <strong>End:</strong> {new Date(booking.end_time).toLocaleString()}
                              </Typography>
                              <Typography variant="body2" sx={{ mb: 2 }}>
                                <strong>Purpose:</strong> {booking.purpose || "No purpose specified"}
                              </Typography>

                              {}
                              {booking.status !== "cancelled" && (
                                <Button
                                  variant="outlined"
                                  color="error"
                                  size="small"
                                  fullWidth
                                  onClick={() => handleCancelBooking(booking.id, booking.room_name)}
                                  sx={{
                                    borderRadius: 2,
                                    mt: 1,
                                    "&:hover": {
                                      backgroundColor: "#ffebee",
                                      borderColor: "#f44336",
                                    }
                                  }}
                                >
                                  🗑️ Cancel Booking
                                </Button>
                              )}
                            </CardContent>
                          </Card>
                        </Slide>
                      </Grid>
                    ))
                  )}
                </Grid>
              ) : activeView === "canceled-bookings" ? (
                <Grid container spacing={3}>
                  {canceledBookings.length === 0 ? (
                    <Grid item xs={12}>
                      <Box sx={{ textAlign: "center", py: 8 }}>
                        <PersonIcon sx={{ fontSize: 80, color: "#ccc", mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          No canceled bookings
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          You haven't canceled any bookings yet.
                        </Typography>
                      </Box>
                    </Grid>
                  ) : (
                    paginatedCanceledBookings.map((booking: any, index) => (
                      <Grid item xs={12} sm={6} md={4} key={booking.id}>
                        <Slide direction="up" in={true} timeout={300 + index * 100}>
                          <Card sx={{
                            borderRadius: 4,
                            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                            transition: "all 0.3s ease",
                            "&:hover": { transform: "translateY(-4px)", boxShadow: "0 16px 48px rgba(0,0,0,0.15)" },
                            border: "2px solid #ffebee"
                          }}>
                            <CardContent sx={{ p: 3 }}>
                              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                                <Typography variant="h6" fontWeight="bold" sx={{ color: "#1e3c72" }}>
                                  {booking.room_name}
                                </Typography>
                                <Chip
                                  label="CANCELLED"
                                  size="small"
                                  sx={{
                                    bgcolor: "#ffebee",
                                    color: "#c62828",
                                    fontWeight: "bold",
                                  }}
                                />
                              </Box>
                              <Typography variant="body2" sx={{ mb: 1 }}>
                                <strong>Start:</strong> {new Date(booking.start_time).toLocaleString()}
                              </Typography>
                              <Typography variant="body2" sx={{ mb: 1 }}>
                                <strong>End:</strong> {new Date(booking.end_time).toLocaleString()}
                              </Typography>
                              <Typography variant="body2" sx={{ mb: 2 }}>
                                <strong>Purpose:</strong> {booking.purpose || "No purpose specified"}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                Booking ID: {booking.id}
                              </Typography>
                            </CardContent>
                          </Card>
                        </Slide>
                      </Grid>
                    ))
                  )}
                </Grid>
              ) : (
                <Grid container spacing={3}>
                  {getFilteredContent().length === 0 ? (
                    <Grid item xs={12}>
                      <Box sx={{ textAlign: "center", py: 8 }}>
                        <RoomIcon sx={{ fontSize: 80, color: "#ccc", mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          No rooms found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          No rooms in the system.
                        </Typography>
                      </Box>
                    </Grid>
                  ) : (
                    paginatedTR.map((room: any, index) => (
                    <Grid item xs={12} sm={6} lg={4} xl={3} key={room.id}>
                      <Slide direction="up" in={true} timeout={300 + index * 100}>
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
                          maxHeight: "400px"
                        }}>
                          {}
                          {room.image && (
                            <Box
                              component="img"
                              src={room.image ? `http://localhost:3000${room.image}` : '/default-room.jpg'}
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
                              {room.equipment.length > 0 && (
                                <Chip
                                  label={`🔧 ${room.equipment.length} items`}
                                  size="small"
                                  sx={{
                                    bgcolor: "#f3e5f5",
                                    color: "#8e24aa",
                                    fontWeight: "600",
                                    fontSize: "0.7rem",
                                    height: "20px",
                                  }}
                                />
                              )}
                            </Box>

                            {}
                            {room.equipment.length > 0 && (
                              <Typography variant="body2" color="text.secondary" sx={{
                                fontSize: "0.75rem",
                                display: "-webkit-box",
                                WebkitLineClamp: 1,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                mb: 1.5,
                                flex: 1,
                              }}>
                                <strong>🔧</strong> {room.equipment.join(", ")}
                              </Typography>
                            )}

                            {}
                            <Box sx={{ mt: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                              <Chip
                                label={room.available ? "✅ Available" : "🔴 Occupied"}
                                size="small"
                                sx={{
                                  bgcolor: room.available ? "#e8f5e8" : "#ffebee",
                                  color: room.available ? "#2e7d32" : "#c62828",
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
                            <Button
                              variant="contained"
                              fullWidth
                              onClick={() => handleCheckAvailability(room)}
                              sx={{
                                borderRadius: 2,
                                py: 1,
                                background: "linear-gradient(45deg, #2196f3, #42a5f5)",
                                "&:hover": {
                                  background: "linear-gradient(45deg, #42a5f5, #2196f3)",
                                  transform: "scale(1.02)",
                                  boxShadow: "0 4px 12px rgba(33, 150, 243, 0.3)",
                                },
                                transition: "all 0.2s ease",
                                fontSize: "0.8rem",
                                fontWeight: "600",
                              }}
                            >
                              📅 Check Availability
                            </Button>
                          </CardContent>
                        </Card>
                      </Slide>
                    </Grid>
                    ))
                  )}
                </Grid>
              )}<Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(e, page) => setCurrentPage(page)}
                  color="primary"
                />
              </Box>
            </Paper>


            <RoomCalendar
              open={calendarOpen}
              onClose={handleCloseCalendar}
              room={selectedRoomForCalendar}
              events={calendarEvents}
              onBookingSuccess={handleBookingSuccess}
            />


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