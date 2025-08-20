import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Avatar,
  Grid,
  Paper,
  Divider,
  Chip,
  IconButton,
  Fade,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
} from "@mui/material";
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  AdminPanelSettings as AdminIcon,
  Lock as LockIcon,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import Navbar from "../components/navbar";
import axios from "axios";
import Swal from 'sweetalert2';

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

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<Partial<User>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await axios.get("http://localhost:3000/api/protected/profile", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setUser(response.data);
      setLoading(false);
    } catch (error: any) {
      console.error("Error fetching profile:", error);
      if (error.response?.status === 401) {
        navigate("/login");
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Failed to Load Profile',
          text: 'Unable to fetch your profile information',
          confirmButtonColor: '#f44336'
        });
      }
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditData(user || {});
    setEditMode(true);
    setMessage(null);
  };

  const handleCancel = () => {
    setEditMode(false);
    setEditData({});
    setMessage(null);
  };

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.put("http://localhost:3000/api/protected/profile", editData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setUser(response.data.user);

      
      const currentUserInfo = JSON.parse(localStorage.getItem("user") || "{}");
      localStorage.setItem("user", JSON.stringify({ ...currentUserInfo, ...response.data.user }));

      setEditMode(false);

      Swal.fire({
        icon: 'success',
        title: 'Profile Updated!',
        text: 'Your profile has been successfully updated.',
        confirmButtonColor: '#4caf50'
      });
    } catch (error: any) {
      console.error("Error updating profile:", error);
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: error.response?.data?.error || "Failed to update profile",
        confirmButtonColor: '#f44336'
      });
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field: keyof User, value: string) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  const handlePasswordChange = async () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Information',
        text: 'Please fill in all password fields',
        confirmButtonColor: '#f44336'
      });
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Passwords Don\'t Match',
        text: 'New password and confirmation password must match',
        confirmButtonColor: '#f44336'
      });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      Swal.fire({
        icon: 'error',
        title: 'Password Too Short',
        text: 'New password must be at least 6 characters long',
        confirmButtonColor: '#f44336'
      });
      return;
    }

    setChangingPassword(true);
    try {
      const token = localStorage.getItem("accessToken");
      await axios.put("http://localhost:3000/api/protected/change-password", {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setPasswordDialogOpen(false);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });

      Swal.fire({
        icon: 'success',
        title: 'Password Changed!',
        text: 'Your password has been successfully updated.',
        confirmButtonColor: '#4caf50'
      });
    } catch (error: any) {
      console.error("Error changing password:", error);
      Swal.fire({
        icon: 'error',
        title: 'Password Change Failed',
        text: error.response?.data?.error || "Failed to change password",
        confirmButtonColor: '#f44336'
      });
    } finally {
      setChangingPassword(false);
    }
  };

  const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Box sx={{ pt: 12, display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
          <Typography variant="h6">Loading profile...</Typography>
        </Box>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <Navbar />
        <Box sx={{ pt: 12, display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
          <Typography variant="h6" color="error">Failed to load profile</Typography>
        </Box>
      </>
    );
  }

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
                  My Profile
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Manage your account information and preferences
                </Typography>
              </Box>
            </Paper>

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
            <Grid container spacing={4}>
              {}
              <Grid item xs={12} md={4}>
                <Card sx={{ 
                  borderRadius: 4, 
                  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                  height: "fit-content"
                }}>
                  <CardContent sx={{ textAlign: "center", p: 4 }}>
                    <Avatar
                      sx={{
                        width: 120,
                        height: 120,
                        mx: "auto",
                        mb: 2,
                        background: user.role === "admin" 
                          ? "linear-gradient(135deg, #f093fb, #f5576c)"
                          : "linear-gradient(135deg, #4facfe, #00f2fe)",
                        fontSize: "3rem",
                        fontWeight: "bold",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                      }}
                    >
                      {user.first_name[0]}{user.last_name[0]}
                    </Avatar>
                    <Typography variant="h5" fontWeight="bold" sx={{ color: "#1e3c72", mb: 1 }}>
                      {user.first_name} {user.last_name}
                    </Typography>
                    <Chip
                      label={user.role.toUpperCase()}
                      icon={user.role === "admin" ? <AdminIcon /> : <PersonIcon />}
                      sx={{
                        background: user.role === "admin" 
                          ? "linear-gradient(45deg, #f093fb, #f5576c)"
                          : "linear-gradient(45deg, #4facfe, #00f2fe)",
                        color: "white",
                        fontWeight: "bold",
                        mb: 2,
                      }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      Member since {new Date(user.created_at).toLocaleDateString()}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              {}
              <Grid item xs={12} md={8}>
                <Card sx={{ 
                  borderRadius: 4, 
                  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                }}>
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                      <Typography variant="h5" fontWeight="bold" sx={{ color: "#1e3c72" }}>
                        Account Information
                      </Typography>
                      {!editMode ? (
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Button
                            variant="outlined"
                            startIcon={<LockIcon />}
                            onClick={() => setPasswordDialogOpen(true)}
                            sx={{
                              borderRadius: 3,
                              borderColor: "#ff9800",
                              color: "#ff9800",
                              "&:hover": {
                                borderColor: "#f57c00",
                                backgroundColor: "rgba(255, 152, 0, 0.04)",
                              },
                            }}
                          >
                            Change Password
                          </Button>
                          <Button
                            variant="contained"
                            startIcon={<EditIcon />}
                            onClick={handleEdit}
                            sx={{
                              borderRadius: 3,
                              background: "linear-gradient(45deg, #1e3c72, #2a5298)",
                              "&:hover": {
                                background: "linear-gradient(45deg, #2a5298, #1e3c72)",
                                transform: "scale(1.05)",
                              },
                              transition: "all 0.2s ease",
                            }}
                          >
                            Edit Profile
                          </Button>
                        </Box>
                      ) : (
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Button
                            variant="outlined"
                            startIcon={<CancelIcon />}
                            onClick={handleCancel}
                            sx={{ borderRadius: 2 }}
                          >
                            Cancel
                          </Button>
                          <Button
                            variant="contained"
                            startIcon={<SaveIcon />}
                            onClick={handleSave}
                            disabled={saving}
                            sx={{
                              borderRadius: 2,
                              background: "linear-gradient(45deg, #4caf50, #66bb6a)",
                              "&:hover": {
                                background: "linear-gradient(45deg, #66bb6a, #4caf50)",
                              },
                            }}
                          >
                            {saving ? "Saving..." : "Save"}
                          </Button>
                        </Box>
                      )}
                    </Box>

                    <Divider sx={{ mb: 3 }} />

                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="First Name"
                          value={editMode ? (editData.first_name || "") : user.first_name}
                          onChange={(e) => setEditData({ ...editData, first_name: e.target.value })}
                          fullWidth
                          disabled={!editMode}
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
                          value={editMode ? (editData.last_name || "") : user.last_name}
                          onChange={(e) => setEditData({ ...editData, last_name: e.target.value })}
                          fullWidth
                          disabled={!editMode}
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
                          value={editMode ? (editData.username || "") : user.username}
                          onChange={(e) => setEditData({ ...editData, username: e.target.value })}
                          fullWidth
                          disabled={!editMode}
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
                          value={editMode ? (editData.email || "") : user.email}
                          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                          fullWidth
                          disabled={!editMode}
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
                          label="Phone Number"
                          value={editMode ? (editData.num_tel || "") : (user.num_tel || "")}
                          onChange={(e) => setEditData({ ...editData, num_tel: e.target.value })}
                          fullWidth
                          disabled={!editMode}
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
                          label="Company"
                          value={editMode ? (editData.entreprise || "") : (user.entreprise || "")}
                          onChange={(e) => setEditData({ ...editData, entreprise: e.target.value })}
                          fullWidth
                          disabled={!editMode}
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
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Fade>
      </Box>

      {/* Password Change Dialog */}
      <Dialog
        open={passwordDialogOpen}
        onClose={() => setPasswordDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{
          background: "linear-gradient(45deg, #ff9800, #ffb74d)",
          color: "white",
          fontWeight: "bold"
        }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <LockIcon />
            Change Password
          </Box>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <TextField
            fullWidth
            label="Current Password"
            type={showPasswords.current ? "text" : "password"}
            value={passwordData.currentPassword}
            onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
            margin="normal"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => togglePasswordVisibility('current')}
                    edge="end"
                  >
                    {showPasswords.current ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            fullWidth
            label="New Password"
            type={showPasswords.new ? "text" : "password"}
            value={passwordData.newPassword}
            onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
            margin="normal"
            helperText="Must be at least 6 characters long"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => togglePasswordVisibility('new')}
                    edge="end"
                  >
                    {showPasswords.new ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            fullWidth
            label="Confirm New Password"
            type={showPasswords.confirm ? "text" : "password"}
            value={passwordData.confirmPassword}
            onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
            margin="normal"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => togglePasswordVisibility('confirm')}
                    edge="end"
                  >
                    {showPasswords.confirm ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 1 }}>
          <Button
            onClick={() => {
              setPasswordDialogOpen(false);
              setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            }}
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handlePasswordChange}
            variant="contained"
            disabled={changingPassword}
            sx={{
              borderRadius: 2,
              background: "linear-gradient(45deg, #ff9800, #ffb74d)",
              "&:hover": {
                background: "linear-gradient(45deg, #ffb74d, #ff9800)",
              },
            }}
          >
            {changingPassword ? "Changing..." : "Change Password"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Profile;