import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Events from "../pages/Events";
import Bookings from "../pages/Bookings";
import Profile from "../pages/Profile";

import ProtectedRoute from "../components/ProtectedRoute";
import RoleProtectedRoute from "../components/RoleProtectedRoute";

import CreateEvent from "../pages/CreateEvent";
import ApproveEvents from "../pages/ApproveEvents";
import EventDetails from "../pages/EventDetails";
import ManageEvents from "../pages/ManageEvents";
import Users from "../pages/Users";
import Analytics from "../pages/Analytics";
import AllBookings from "../pages/AllBookings";

function AppRoutes() {

  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />



      {/* Common Dashboard */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/events/:id"
        element={
          <ProtectedRoute>
            <EventDetails />
          </ProtectedRoute>
        }
      />


      {/* USER */}

      <Route
        path="/bookings"
        element={
          <RoleProtectedRoute allowedRoles={["USER"]}>
            <Bookings />
          </RoleProtectedRoute>
        }
      />

      <Route path="/events" element={<Events/>}/>
      
      <Route
        path="/profile"
        element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
        }
      />


      {/* ADMIN */}

      <Route
        path="/create-event"
        element={
          <RoleProtectedRoute allowedRoles={["ADMIN"]}>
            <CreateEvent />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/manage-events"
        element={
          <RoleProtectedRoute allowedRoles={["ADMIN"]}>
            <ManageEvents />
          </RoleProtectedRoute>
        }
      />



      {/* SUPER ADMIN */}

      <Route
        path="/approve-events"
        element={
          <RoleProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <ApproveEvents />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/all-bookings"
        element={
          <RoleProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <AllBookings />
          </RoleProtectedRoute>
        }
      />



      {/* OWNER */}

      <Route
        path="/users"
        element={
          <RoleProtectedRoute allowedRoles={["OWNER"]}>
            <Users />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <RoleProtectedRoute allowedRoles={["OWNER"]}>
            <Analytics />
          </RoleProtectedRoute>
        }
      />

    </Routes>
  );
}

export default AppRoutes;