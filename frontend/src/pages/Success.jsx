import { useLocation, useNavigate } from "react-router-dom";

function Success() {

  const location = useLocation();
  const navigate = useNavigate();

  const paymentId =
    location.state?.paymentId || "N/A";

  const amount =
    location.state?.amount || 0;

  const type =
    location.state?.type || "Booking";

  const name =
    location.state?.name || "TravelMate";

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow:
            "0 5px 20px rgba(0,0,0,.15)",
          textAlign: "center",
          width: "500px",
          maxWidth: "100%"
        }}
      >

        <h1>
          🎉 Booking Successful
        </h1>

        <h2>
          {type}: {name}
        </h2>

        <h3>
          Amount Paid: ₹{amount}
        </h3>

        <p>
          Payment ID:
        </p>

        <strong>
          {paymentId}
        </strong>

        <br /><br />

        <div
          style={{
            display: "flex",
            gap: "15px",
            justifyContent: "center"
          }}
        >

          <button
            onClick={() =>
              navigate("/dashboard")
            }
            style={{
              padding: "12px 25px",
              border: "none",
              borderRadius: "8px",
              background: "#023047",
              color: "white",
              cursor: "pointer"
            }}
          >
            Dashboard
          </button>

          <button
            onClick={() =>
              navigate("/")
            }
            style={{
              padding: "12px 25px",
              border: "none",
              borderRadius: "8px",
              background: "#ffb703",
              color: "black",
              cursor: "pointer"
            }}
          >
            Home
          </button>

        </div>

      </div>
    </div>
  );
}

export default Success;