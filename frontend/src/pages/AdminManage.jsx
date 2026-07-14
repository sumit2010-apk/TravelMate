import { useEffect, useState } from "react";
import axios from "axios";

function AdminManage() {

  const [hotels, setHotels] = useState([]);
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    fetchHotels();
    fetchPackages();
  }, []);

  const fetchHotels = async () => {

    const response = await axios.get(
      "http://localhost:5000/api/travel/hotels"
    );

    setHotels(response.data);

  };

  const fetchPackages = async () => {

    const response = await axios.get(
      "http://localhost:5000/api/travel/packages"
    );

    setPackages(response.data);

  };

  const deleteHotel = async (id) => {

    await axios.delete(
      `http://localhost:5000/api/admin/hotel/${id}`
    );

    alert("Hotel Deleted");

    fetchHotels();

  };

  const deletePackage = async (id) => {

    await axios.delete(
      `http://localhost:5000/api/admin/package/${id}`
    );

    alert("Package Deleted");

    fetchPackages();

  };

  return (
    <div style={{ padding: "40px" }}>

      <h1>Admin Management</h1>

      <h2>Hotels</h2>

      {hotels.map((hotel) => (

        <div
          key={hotel._id}
          style={{
            border: "1px solid #ddd",
            margin: "10px",
            padding: "10px"
          }}
        >

          <h3>{hotel.name}</h3>

          <button
            onClick={() =>
              deleteHotel(hotel._id)
            }
          >
            Delete Hotel
          </button>

        </div>

      ))}

      <hr />

      <h2>Packages</h2>

      {packages.map((pkg) => (

        <div
          key={pkg._id}
          style={{
            border: "1px solid #ddd",
            margin: "10px",
            padding: "10px"
          }}
        >

          <h3>{pkg.place}</h3>

          <button
            onClick={() =>
              deletePackage(pkg._id)
            }
          >
            Delete Package
          </button>

        </div>

      ))}

    </div>
  );
}

export default AdminManage;