import { useState } from "react";
import axios from "axios";

function Admin() {
  const [hotel, setHotel] = useState({
    name: "",
    location: "",
    image: "",
    rating: "",
    price: ""
  });

  const [pkg, setPkg] = useState({
    place: "",
    image: "",
    days: "",
    hotel: "",
    travel: "",
    rating: "",
    discount: "",
    price: ""
  });

  const API_URL =
    "https://travelmate1-u8qz.onrender.com";

  const handleChange = (e) => {
    setHotel({
      ...hotel,
      [e.target.name]: e.target.value
    });
  };

  const addHotel = async () => {
    try {
      await axios.post(
        `${API_URL}/api/admin/hotel`,
        hotel
      );

      alert(
        "Hotel Added Successfully"
      );

      setHotel({
        name: "",
        location: "",
        image: "",
        rating: "",
        price: ""
      });

    } catch (error) {
      console.log(error);

      alert(
        "Failed to add hotel"
      );
    }
  };

  const addPackage = async () => {
    try {
      await axios.post(
        `${API_URL}/api/admin/package`,
        pkg
      );

      alert(
        "Package Added Successfully"
      );

      setPkg({
        place: "",
        image: "",
        days: "",
        hotel: "",
        travel: "",
        rating: "",
        discount: "",
        price: ""
      });

    } catch (error) {
      console.log(error);

      alert(
        "Failed to add package"
      );
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "700px",
        margin: "auto"
      }}
    >
      <h1>Admin Panel</h1>

      <h2>Add Hotel</h2>

      <input
        type="text"
        name="name"
        placeholder="Hotel Name"
        value={hotel.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="location"
        placeholder="Location"
        value={hotel.location}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={hotel.image}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="rating"
        placeholder="Rating"
        value={hotel.rating}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={hotel.price}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={addHotel}>
        Add Hotel
      </button>

      <hr style={{ margin: "40px 0" }} />

      <h2>Add Package</h2>

      <input
        type="text"
        placeholder="Place"
        value={pkg.place}
        onChange={(e) =>
          setPkg({
            ...pkg,
            place: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Image URL"
        value={pkg.image}
        onChange={(e) =>
          setPkg({
            ...pkg,
            image: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Days"
        value={pkg.days}
        onChange={(e) =>
          setPkg({
            ...pkg,
            days: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Hotel"
        value={pkg.hotel}
        onChange={(e) =>
          setPkg({
            ...pkg,
            hotel: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Travel"
        value={pkg.travel}
        onChange={(e) =>
          setPkg({
            ...pkg,
            travel: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Rating"
        value={pkg.rating}
        onChange={(e) =>
          setPkg({
            ...pkg,
            rating: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Discount"
        value={pkg.discount}
        onChange={(e) =>
          setPkg({
            ...pkg,
            discount: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Price"
        value={pkg.price}
        onChange={(e) =>
          setPkg({
            ...pkg,
            price: e.target.value
          })
        }
      />

      <br /><br />

      <button onClick={addPackage}>
        Add Package
      </button>
    </div>
  );
}

export default Admin;