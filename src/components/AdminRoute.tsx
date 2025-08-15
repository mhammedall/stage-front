import React from "react";
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface AdminRouteProps {
  children: ReactNode;
}

const AdminRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const token = localStorage.getItem("accessToken");
  const user = localStorage.getItem("user");
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  if (user) {
    const parsed = JSON.parse(user);
    if (parsed.role !== "admin") {
      return <Navigate to="/userdashboard" replace />;
    }
  } else {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

export default AdminRoute;
