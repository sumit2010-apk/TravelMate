import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Packages from "./pages/Packages";
import Login from "./pages/Login";
import Booking from "./pages/Booking";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Recommendation from "./pages/Recommendation";
import Admin from "./pages/Admin";
import AdminManage from "./pages/AdminManage";
import HotelDetails from "./pages/HotelDetails";
import Payment from "./pages/Payment";
import TripPlanner from "./pages/TripPlanner";
import SmartHotel from "./pages/SmartHotel";
import Success from "./pages/Success";

import "./styles/style.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/hotels"
          element={<Hotels />}
        />

        <Route
          path="/packages"
          element={<Packages />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/recommendation"
          element={
            <ProtectedRoute>
              <Recommendation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trip-planner"
          element={<TripPlanner />}
        />

        <Route
          path="/smart-hotel"
          element={<SmartHotel />}
        />

        <Route
          path="/payment"
          element={<Payment />}
        />

        <Route
          path="/admin"
          element={<Admin />}
        />

        <Route
          path="/admin-manage"
          element={<AdminManage />}
        />

        <Route
          path="/hotel/:id"
          element={<HotelDetails />}
        />
        <Route
  path="/success"
  element={<Success />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;