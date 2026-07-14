import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "white"
          }}
        >
          <h2>✈️ TravelMate</h2>
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/hotels">Hotels</Link>

        <Link to="/packages">Packages</Link>

        <Link to="/recommendation">
          AI Recommend
        </Link>

        <Link to="/trip-planner">
          Trip Planner
        </Link>

        <Link to="/smart-hotel">
          Smart Hotel
        </Link>

        <Link to="/booking">
          Booking
        </Link>

        <Link to="/admin">
          Admin
        </Link>

        {!token ? (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/dashboard">
              Dashboard
            </Link>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;