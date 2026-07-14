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

  const handleChange = (e) => {
    setHotel({
      ...hotel,
      [e.target.name]: e.target.value
    });
  };

  const addHotel = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/admin/hotel",
        hotel
      );

      alert("Hotel Added Successfully");

    } catch (error) {

      console.log(error);
      alert("Failed");

    }

  };

  const addPackage = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/admin/package",
        pkg
      );

      alert("Package Added Successfully");

    } catch (error) {

      console.log(error);
      alert("Failed");

    }

  };

  return (
    <div style={{ padding: "40px" }}>

      <h1>Admin Panel</h1>

      <h2>Add Hotel</h2>

      <input
        type="text"
        name="name"
        placeholder="Hotel Name"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="location"
        placeholder="Location"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="image"
        placeholder="Image URL"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="rating"
        placeholder="Rating"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="price"
        placeholder="Price"
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={addHotel}>
        Add Hotel
      </button>

      <hr style={{ margin: "30px 0" }} />

      <h2>Add Package</h2>

      <input
        type="text"
        placeholder="Place"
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