import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute() {
  const { data: user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Checking session...</div>; // Prevents flashing login screen on refresh
  }

  return user ? <Outlet /> : <Navigate to="/" replace />;
}
