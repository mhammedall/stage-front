import React from "react";
import { Card, Box } from "@mui/material";

type StyledCardProps = {
  imageUrl?: string;
  overlayColor?: string;
  children: React.ReactNode;
  imageHeight?: number | string;
  hoverScale?: boolean;
};

const StyledCard: React.FC<StyledCardProps> = ({
  imageUrl,
  overlayColor = "rgba(0,0,0,0.3)",
  children,
  imageHeight = 160,
  hoverScale = true,
}) => {
  return (
    <Card
      sx={{
        position: "relative",
        borderRadius: 3,
        overflow: "hidden",
        bgcolor: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
        transition: "transform 0.2s",
        ...(hoverScale && { "&:hover": { transform: "scale(1.03)" } }),
      }}
    >
      {imageUrl && (
        <Box sx={{ position: "relative" }}>
          <Box
            component="img"
            src={imageUrl}
            alt="Card background"
            sx={{
              width: "100%",
              height: imageHeight,
              objectFit: "cover",
              filter: "brightness(0.8)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              bgcolor: overlayColor,
            }}
          />
        </Box>
      )}

      <Box sx={{ position: "relative", zIndex: 1, p: 2, color: "white" }}>
        {children}
      </Box>
    </Card>
  );
};

export default StyledCard;
