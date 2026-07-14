import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function Payment() {

  const API_URL =
    "https://travelmate1-u8qz.onrender.com";

  const location = useLocation();
  const navigate = useNavigate();

  const amount = location.state?.amount || 0;
  const name = location.state?.name || "";
  const type = location.state?.type || "";

  const handlePayment = async () => {

    if (amount <= 0) {
      alert(
        "Please select a hotel or package first."
      );
      return;
    }

    try {

      const order = await axios.post(
        `${API_URL}/api/payment/create-order`,
        {
          amount: amount
        }
      );

      const options = {

        key:
          import.meta.env
            .VITE_RAZORPAY_KEY_ID,

        amount:
          order.data.amount,

        currency:
          order.data.currency,

        name:
          "TravelMate",

        description:
          `${type} Booking Payment`,

        order_id:
          order.data.id,

        handler: async function (
          response
        ) {

          try {

            const user =
              JSON.parse(
                localStorage.getItem(
                  "user"
                )
              );

            await axios.post(
              `${API_URL}/api/bookings/create`,
              {
                userEmail:
                  user?.email ||
                  "guest@travelmate.com",

                destination:
                  name,

                people: 1,

                days: 1,

                totalCost:
                  amount
              }
            );

          } catch (error) {

            console.log(
              "Booking save failed:",
              error
            );

          }

          alert(
            `${type} booking successful!\nPayment ID: ${response.razorpay_payment_id}`
          );

          navigate(
            "/dashboard"
          );

        },

        prefill: {
          name:
            "Sumit Singh",

          email:
            "sumitsing2611@gmail.com"
        },

        theme: {
          color:
            "#023047"
        }
      };

      const razorpay =
        new window.Razorpay(
          options
        );

      razorpay.open();

    } catch (error) {

      console.log(error);

      alert(
        "Payment Failed"
      );

    }

  };

  return (

    <div
      className="payment-page"
      style={{
        padding: "50px",
        textAlign: "center"
      }}
    >

      <h1>
        TravelMate Payment
      </h1>

      {amount > 0 ? (

        <div
          style={{
            maxWidth: "500px",
            margin: "30px auto",
            padding: "30px",
            background: "white",
            borderRadius: "15px",
            boxShadow:
              "0 5px 20px rgba(0,0,0,.15)"
          }}
        >

          <h2>
            {type}: {name}
          </h2>

          <h3>
            Amount Payable
          </h3>

          <h1
            style={{
              color:
                "#023047"
            }}
          >
            ₹{amount}
          </h1>

          <button
            onClick={
              handlePayment
            }
            style={{
              padding:
                "15px 40px",

              fontSize:
                "18px",

              border:
                "none",

              borderRadius:
                "10px",

              background:
                "#ffb703",

              cursor:
                "pointer",

              fontWeight:
                "bold",

              marginTop:
                "20px"
            }}
          >
            Pay ₹{amount}
          </button>

        </div>

      ) : (

        <div>

          <h2>
            No booking selected.
          </h2>

          <p>
            Please choose a hotel
            or package first.
          </p>

          <button
            onClick={() =>
              navigate(
                "/hotels"
              )
            }
            style={{
              padding:
                "12px 25px",

              border:
                "none",

              borderRadius:
                "10px",

              background:
                "#023047",

              color:
                "white",

              cursor:
                "pointer"
            }}
          >
            Browse Hotels
          </button>

        </div>

      )}

    </div>

  );
}

export default Payment;