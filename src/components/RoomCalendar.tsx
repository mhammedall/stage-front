import React, { useState, useCallback } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Chip,
  Typography,
  TextField,
  CircularProgress,
} from '@mui/material';
import Swal from 'sweetalert2';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import type { View } from 'react-big-calendar';
import moment from 'moment';
import axios from 'axios';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

interface RoomCalendarProps {
  open: boolean;
  onClose: () => void;
  room: any;
  events: any[];
  onBookingSuccess: () => void;
}

interface BookingDialogProps {
  open: boolean;
  onClose: () => void;
  room: any;
  selectedSlot: any;
  onBookingSuccess: () => void;
}

const BookingDialog: React.FC<BookingDialogProps> = ({
  open,
  onClose,
  room,
  selectedSlot,
  onBookingSuccess,
}) => {
  const [purpose, setPurpose] = useState('');
  const [loading, setLoading] = useState(false);
  const handleBooking = async () => {
    if (!selectedSlot) return;

    setLoading(true);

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
  room_id: room.id,
  start_time: moment(selectedSlot.start).format('YYYY-MM-DD HH:mm:ss'),
  end_time: moment(selectedSlot.end).format('YYYY-MM-DD HH:mm:ss'),
  purpose: purpose || "",
};

      await axios.post("http://localhost:3000/api/reservations", bookingPayload, config);
      
      onBookingSuccess();
      onClose();
      setPurpose('');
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
      }

      Swal.fire({
        icon: 'error',
        title: 'Booking Failed',
        text: errorMessage,
        confirmButtonColor: '#f44336'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ 
        background: "linear-gradient(135deg, #4caf50, #66bb6a)",
        color: "white",
        fontWeight: "bold"
      }}>
        📝 Book {room?.name}
      </DialogTitle>
      <DialogContent sx={{ p: 3 }}>
        {selectedSlot && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Selected Time Slot
            </Typography>
            <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
              <Chip 
                label={`Start: ${moment(selectedSlot.start).format('MMM DD, YYYY HH:mm')}`}
                color="primary"
              />
              <Chip 
                label={`End: ${moment(selectedSlot.end).format('MMM DD, YYYY HH:mm')}`}
                color="secondary"
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              Duration: {moment.duration(moment(selectedSlot.end).diff(moment(selectedSlot.start))).humanize()}
            </Typography>
          </Box>
        )}

        <TextField
          label="Purpose (Optional)"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          fullWidth
          multiline
          rows={3}
          placeholder="Meeting purpose, agenda, or notes..."
          sx={{ mb: 2 }}
        />
      </DialogContent>
      <DialogActions sx={{ p: 3, gap: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button
          onClick={handleBooking}
          variant="contained"
          disabled={loading}
          sx={{
            background: "linear-gradient(45deg, #4caf50, #66bb6a)",
            "&:hover": {
              background: "linear-gradient(45deg, #66bb6a, #4caf50)",
            }
          }}
        >
          {loading ? <CircularProgress size={20} color="inherit" /> : "Confirm Booking"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const RoomCalendar: React.FC<RoomCalendarProps> = ({
  open,
  onClose,
  room,
  events,
  onBookingSuccess,
}) => {
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState<View>('week');

  const handleSelectSlot = useCallback((slotInfo: any) => {
    if (moment(slotInfo.start).isBefore(moment())) return;

    setSelectedSlot(slotInfo);
    setBookingDialogOpen(true);
  }, []);

  const handleBookingSuccess = () => {
    setBookingDialogOpen(false);
    setSelectedSlot(null);
    onBookingSuccess();
  };

  const handleNavigate = (newDate: Date) => {
    setCurrentDate(newDate);
  };

  const handleViewChange = (view: View) => {
    setCurrentView(view);
  };

  const handleTodayClick = () => {
    setCurrentDate(new Date());
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="lg"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 4,
              boxShadow: "0 24px 48px rgba(0,0,0,0.2)",
              height: "90vh",
            }
          }
        }}
      >
        <DialogTitle sx={{ 
          background: "linear-gradient(135deg, #2196f3 0%, #42a5f5 100%)",
          color: "white",
          textAlign: "center",
          fontWeight: "bold",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <Box>
            📅 {room?.name} - Availability Calendar
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Chip 
              label={`Capacity: ${room?.capacity} people`} 
              size="small"
              sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white" }}
            />
            <Chip 
              label={room?.location || "Location TBD"} 
              size="small"
              sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white" }}
            />
          </Box>
        </DialogTitle>
        <DialogContent sx={{ p: 0, height: "100%" }}>
          <Box sx={{ height: "100%", p: 2 }}>
            <Calendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              style={{ height: "100%" }}
              views={['month', 'week', 'day']}
              view={currentView}
              onView={handleViewChange}
              date={currentDate}
              onNavigate={handleNavigate}
              step={30}
              timeslots={2}
              selectable={true}
              onSelectSlot={handleSelectSlot}
              eventPropGetter={(event: any) => {
                let bgColor = "#9e9e9e"; 

                switch(event.resource.status) {
                  case "approved":
                  case "confirmed":
                    bgColor = "#f44336";
                    break;
                  case "pending":
                    bgColor = "#ff9800";
                    break;
                  case "rejected":
                    bgColor = "#9e9e9e";
                    break;
                  default:
                    bgColor = "#9e9e9e";
                }

                return {
                  style: {
                    backgroundColor: bgColor,
                    borderRadius: "4px",
                    opacity: 0.8,
                    color: "white",
                    border: "0px",
                    display: "block",
                  }
                };
              }}
              formats={{
                timeGutterFormat: 'HH:mm',
                eventTimeRangeFormat: ({ start, end }: any) =>
                  `${moment(start).format('HH:mm')} - ${moment(end).format('HH:mm')}`
              }}
              components={{
                toolbar: ({ onNavigate, onView, view, date }: any) => (
                  <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2,
                    p: 2,
                    bgcolor: '#f5f5f5',
                    borderRadius: 2
                  }}>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onNavigate('PREV')}
                        sx={{ minWidth: 'auto', px: 2 }}
                      >
                        ←
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={handleTodayClick}
                        sx={{ px: 2 }}
                      >
                        Today
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onNavigate('NEXT')}
                        sx={{ minWidth: 'auto', px: 2 }}
                      >
                        →
                      </Button>
                    </Box>

                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1e3c72' }}>
                      {moment(date).format('MMMM YYYY')}
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {['month', 'week', 'day'].map((viewName) => (
                        <Button 
                          key={viewName}
                          size="small"
                          variant={view === viewName ? 'contained' : 'outlined'}
                          onClick={() => onView(viewName)}
                          sx={{
                            px: 2,
                            textTransform: 'capitalize',
                            ...(view === viewName ? {
                              bgcolor: '#2196f3',
                              '&:hover': { bgcolor: '#1976d2' }
                            } : {})
                          }}
                        >
                          {viewName}
                        </Button>
                      ))}
                    </Box>
                  </Box>
                ),
                event: ({ event }: any) => (
                  <Box sx={{ p: 0.5 }}>
                    <Typography variant="caption" sx={{ fontWeight: 'bold', display: 'block' }}>
                      {event.resource?.user} {}
                    </Typography>
                    {event.resource?.purpose && (
                      <Typography variant="caption" sx={{ fontSize: '0.7rem', opacity: 0.9 }}>
                        {event.resource.purpose}
                      </Typography>
                    )}
                  </Box>
                )
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 2, borderTop: "1px solid #e0e0e0" }}>
          <Box sx={{ display: "flex", gap: 1, mr: "auto" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Box sx={{ width: 16, height: 16, bgcolor: "#f44336", borderRadius: 1 }} />
              <Typography variant="caption">Approved</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Box sx={{ width: 16, height: 16, bgcolor: "#ff9800", borderRadius: 1 }} />
              <Typography variant="caption">Pending</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Box sx={{ width: 16, height: 16, bgcolor: "#9e9e9e", borderRadius: 1 }} />
              <Typography variant="caption">rejected</Typography>
            </Box>
          </Box>

          <Typography variant="body2" color="text.secondary">
            Click and drag on empty slots to book
          </Typography>
          <Button
            onClick={onClose}
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      <BookingDialog
        open={bookingDialogOpen}
        onClose={() => setBookingDialogOpen(false)}
        room={room}
        selectedSlot={selectedSlot}
        onBookingSuccess={handleBookingSuccess}
      />
    </>
  );
};

export default RoomCalendar;
