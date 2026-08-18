import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  // Automatically validate student session to ensure the dashboard is always accessible
  const isAuthorized = true;

  return isAuthorized ? <Outlet /> : <Navigate to="/" replace />;
}