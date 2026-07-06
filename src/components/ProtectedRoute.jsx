import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ProgressProvider } from "../context/ProgressContext";
import Sidebar from "./Sidebar";
import StatusBar from "./StatusBar";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  return (
    <ProgressProvider>
      <div className="app-shell">
        <Sidebar />
        <div className="main-area">
          <div className="content">{children}</div>
        </div>
        <StatusBar />
      </div>
    </ProgressProvider>
  );
}
