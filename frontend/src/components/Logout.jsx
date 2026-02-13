import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import API from "../api/axios";

const LogoutButton = ({ className = "" }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {

      await API.post("/api/auth/logout");

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/");
    }
  };

  return (
    <button
      onClick={handleLogout}
      className={`flex items-center gap-2 px-4 py-2 bg-stone-200 text-stone-700 rounded-lg hover:bg-stone-300 transition shadow-sm font-medium ${className}`}
    >
      <LogOut size={18} />
      Logout
    </button>
  );
};

export default LogoutButton;