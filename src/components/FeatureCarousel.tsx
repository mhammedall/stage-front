import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Container,
} from '@mui/material';
import {
  Schedule,
  Analytics,
  Security,
  Speed,
  Group,
  MeetingRoom,
  ArrowBackIos,
  ArrowForwardIos,
} from '@mui/icons-material';

const features = [
  {
    icon: <Schedule sx={{ fontSize: 60 }} />,
    title: "Real-Time Booking",
    desc: "Instantly see room availability and book spaces with a single click. No more double bookings or scheduling conflicts.",
    color: "#0D47A1",
    bgColor: "rgba(13, 71, 161, 0.1)",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop&crop=center"
  },
  {
    icon: <Analytics sx={{ fontSize: 60 }} />,
    title: "Smart Analytics",
    desc: "Get insights into room utilization, peak hours, and booking patterns to optimize your workspace efficiency.",
    color: "#1976D2",
    bgColor: "rgba(25, 118, 210, 0.1)",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center"
  },
  {
    icon: <Security sx={{ fontSize: 60 }} />,
    title: "Secure Access",
    desc: "Role-based permissions and secure authentication ensure only authorized users can access and manage bookings.",
    color: "#42A5F5",
    bgColor: "rgba(66, 165, 245, 0.1)",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center"
  },
  {
    icon: <Speed sx={{ fontSize: 60 }} />,
    title: "Lightning Fast",
    desc: "Optimized performance ensures quick loading times and smooth user experience across all devices.",
    color: "#0D47A1",
    bgColor: "rgba(13, 71, 161, 0.1)",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=center"
  },
  {
    icon: <Group sx={{ fontSize: 60 }} />,
    title: "Team Collaboration",
    desc: "Share bookings with team members, set up recurring meetings, and manage group reservations effortlessly.",
    color: "#1976D2",
    bgColor: "rgba(25, 118, 210, 0.1)",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop&crop=center"
  },
  {
    icon: <MeetingRoom sx={{ fontSize: 60 }} />,
    title: "Room Management",
    desc: "Comprehensive room management with capacity tracking, equipment lists, and maintenance scheduling.",
    color: "#42A5F5",
    bgColor: "rgba(66, 165, 245, 0.1)",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&crop=center"
  },
];

const FeatureCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextFeature = () => {
    setCurrentIndex((prev) => (prev + 1) % features.length);
  };

  const prevFeature = () => {
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length);
  };

  const currentFeature = features[currentIndex];

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
      <Box sx={{ textAlign: "center", mb: 8 }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          gutterBottom
          sx={{
            color: "#1e293b",
            fontSize: { xs: "2rem", md: "2.5rem" },
          }}
        >
          Everything you need to manage your workspace
        </Typography>
        <Typography 
          variant="h6" 
          color="text.secondary" 
          sx={{ maxWidth: "600px", mx: "auto" }}
        >
          Powerful features designed to streamline your meeting room management and boost team productivity.
        </Typography>
      </Box>

      <Box sx={{ position: 'relative', maxWidth: 800, mx: 'auto' }}>
        <Card
          sx={{
            borderRadius: 6,
            background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
            border: "1px solid rgba(255,255,255,0.2)",
            overflow: "hidden",
            minHeight: 500,
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "6px",
              background: `linear-gradient(90deg, ${currentFeature.color} 0%, ${currentFeature.color}80 100%)`,
            }
          }}
        >
          <Box sx={{ display: 'flex', height: '100%' }}>
            <Box
              sx={{
                flex: 1,
                backgroundImage: `url(${currentFeature.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  background: `linear-gradient(135deg, ${currentFeature.color}20 0%, transparent 100%)`,
                }
              }}
            />
            
            <CardContent sx={{ flex: 1, p: 6, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Box
                sx={{
                  width: 100,
                  height: 100,
                  borderRadius: "25px",
                  background: `linear-gradient(135deg, ${currentFeature.bgColor} 0%, ${currentFeature.color}20 100%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 4,
                  color: currentFeature.color,
                  boxShadow: `0 12px 40px ${currentFeature.color}30`,
                }}
              >
                {currentFeature.icon}
              </Box>
              
              <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
                sx={{
                  color: "#1e293b",
                  mb: 3,
                }}
              >
                {currentFeature.title}
              </Typography>
              
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                  lineHeight: 1.8,
                  fontSize: "1.1rem",
                  mb: 4,
                }}
              >
                {currentFeature.desc}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  {currentIndex + 1} of {features.length}
                </Typography>
                <Box sx={{ flex: 1, height: 2, bgcolor: 'grey.200', borderRadius: 1 }}>
                  <Box
                    sx={{
                      width: `${((currentIndex + 1) / features.length) * 100}%`,
                      height: '100%',
                      bgcolor: currentFeature.color,
                      borderRadius: 1,
                      transition: 'width 0.3s ease',
                    }}
                  />
                </Box>
              </Box>
            </CardContent>
          </Box>
        </Card>

        <IconButton
          onClick={prevFeature}
          sx={{
            position: 'absolute',
            left: -60,
            top: '50%',
            transform: 'translateY(-50%)',
            bgcolor: 'white',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            width: 50,
            height: 50,
            '&:hover': {
              bgcolor: 'grey.50',
              transform: 'translateY(-50%) scale(1.1)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          <ArrowBackIos sx={{ color: currentFeature.color }} />
        </IconButton>

        <IconButton
          onClick={nextFeature}
          sx={{
            position: 'absolute',
            right: -60,
            top: '50%',
            transform: 'translateY(-50%)',
            bgcolor: 'white',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            width: 50,
            height: 50,
            '&:hover': {
              bgcolor: 'grey.50',
              transform: 'translateY(-50%) scale(1.1)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          <ArrowForwardIos sx={{ color: currentFeature.color }} />
        </IconButton>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 4 }}>
          {features.map((_, index) => (
            <Box
              key={index}
              onClick={() => setCurrentIndex(index)}
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: index === currentIndex ? currentFeature.color : 'grey.300',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'scale(1.2)',
                },
              }}
            />
          ))}
        </Box>
      </Box>
    </Container>
  );
};

export default FeatureCarousel;
