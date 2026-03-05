import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import {
  FaHome,
  FaCalendarAlt,
  FaTicketAlt,
  FaUser,
  FaChartBar,
  FaCheckCircle
} from "react-icons/fa";

function Sidebar() {

  const { role } = useContext(AuthContext);

  return (

    <div className="w-64 bg-gray-900 text-white h-screen sticky top-0 p-6">

      <h2 className="text-2xl font-bold mb-10">
        EventSphere
      </h2>

      <ul className="space-y-5">

        {/* Landing Page */}

        <li>
          <Link to="/" className="flex items-center gap-3 hover:text-blue-400">
            <FaHome /> Home
          </Link>
        </li>

        {/* Events */}

        <li>
          <Link to="/events" className="flex items-center gap-3 hover:text-blue-400">
            <FaCalendarAlt /> Events
          </Link>
        </li>

        {/* Dashboard */}

        <li>
          <Link to="/dashboard" className="flex items-center gap-3 hover:text-blue-400">
            <FaChartBar /> Dashboard
          </Link>
        </li>

        {/* USER */}

        {role === "USER" && (
          <li>
            <Link to="/bookings" className="flex items-center gap-3 hover:text-blue-400">
              <FaTicketAlt /> My Bookings
            </Link>
          </li>
        )}

        {/* ADMIN */}

        {role === "ADMIN" && (
          <>
            <li>
              <Link to="/create-event" className="flex items-center gap-3">
                <FaCalendarAlt /> Create Event
              </Link>
            </li>

            <li>
              <Link to="/manage-events" className="flex items-center gap-3">
                <FaTicketAlt /> Manage Events
              </Link>
            </li>
          </>
        )}

        {/* SUPER ADMIN */}

        {role === "SUPER_ADMIN" && (
          <>
            <li>
              <Link to="/approve-events" className="flex items-center gap-3">
                <FaCheckCircle /> Approve Events
              </Link>
            </li>

            <li>
              <Link to="/all-bookings" className="flex items-center gap-3">
                <FaTicketAlt /> All Bookings
              </Link>
            </li>
          </>
        )}

        {/* OWNER */}

        {role === "OWNER" && (
          <>
            <li>
              <Link to="/users" className="flex items-center gap-3">
                <FaUser /> Manage Users
              </Link>
            </li>

            <li>
              <Link to="/analytics" className="flex items-center gap-3">
                <FaChartBar /> Analytics
              </Link>
            </li>
          </>
        )}

        {/* PROFILE */}

        <li>
          <Link to="/profile" className="flex items-center gap-3 hover:text-blue-400">
            <FaUser /> Profile
          </Link>
        </li>

      </ul>

    </div>

  );
}

export default Sidebar;