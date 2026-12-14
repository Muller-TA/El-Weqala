import { Navigate } from "react-router";
import { useAuthStore } from "../../features/auth/store";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const accessToken = useAuthStore((state) => state.accessToken);

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
