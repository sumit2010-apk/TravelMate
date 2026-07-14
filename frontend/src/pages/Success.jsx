import { useLocation, useNavigate } from "react-router-dom";

function Success() {

  const location = useLocation();
  const navigate = useNavigate();

  const paymentId =
    location.state?.paymentId || "";

  const amount =
    location.state?.amount || "";

  const type =
    location.state?.type || "";

  const name =
    location.state?.name || "";

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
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
          width: "500px"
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

        <button
          onClick={() =>
            navigate("/dashboard")
          }
          style={{
            padding:
              "12px 25px",
            border: "none",
            borderRadius:
              "8px",
            background:
              "#023047",
            color:
              "white",
            cursor:
              "pointer"
          }}
        >
          Go To Dashboard
        </button>

      </div>
    </div>
  );
}

export default Success;