import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {

    logout();

    navigate("/login");

  };

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">

      <h1 className="text-xl font-semibold text-gray-800">EventSphere</h1>

      <button
        onClick={handleLogout}
        className="bg-gray-900 text-white px-4 py-1.5 rounded-md hover:bg-black"
      >
        Logout
      </button>

    </div>
  );
}

export default Navbar;