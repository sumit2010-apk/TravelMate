import { useEffect, useState } from "react";
import axios from "axios";

function Reviews({ hotelId }) {

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const fetchReviews = async () => {
    try {

      const response = await axios.get(
        `http://localhost:5000/api/reviews/${hotelId}`
      );

      setReviews(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (hotelId) {
      fetchReviews();
    }
  }, [hotelId]);

  const addReview = async () => {

    try {

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      if (!user) {
        alert("Please login first");
        return;
      }

      await axios.post(
        "http://localhost:5000/api/reviews",
        {
          hotelId,
          userId: user._id,
          userName: user.name,
          rating: Number(rating),
          comment
        }
      );

      setComment("");
      setRating(5);

      fetchReviews();

      alert("Review Added Successfully");

    } catch (error) {

      console.log(error);

      alert("Failed to add review");

    }

  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (sum, review) =>
              sum + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : 0;

  return (

    <div
      style={{
        marginTop: "40px"
      }}
    >

      <h2>
        Reviews & Ratings
      </h2>

      <h3>
        ⭐ {averageRating}
        {" "}
        ({reviews.length} Reviews)
      </h3>

      <div
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px"
        }}
      >

        <h3>
          Add Your Review
        </h3>

        <select
          value={rating}
          onChange={(e) =>
            setRating(
              e.target.value
            )
          }
        >
          <option value="1">
            1 ⭐
          </option>

          <option value="2">
            2 ⭐⭐
          </option>

          <option value="3">
            3 ⭐⭐⭐
          </option>

          <option value="4">
            4 ⭐⭐⭐⭐
          </option>

          <option value="5">
            5 ⭐⭐⭐⭐⭐
          </option>

        </select>

        <br /><br />

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) =>
            setComment(
              e.target.value
            )
          }
          rows="4"
          cols="50"
        />

        <br /><br />

        <button
          onClick={addReview}
        >
          Submit Review
        </button>

      </div>

      {
        reviews.length === 0 && (
          <p>
            No reviews yet.
            Be the first one!
          </p>
        )
      }

      {
        reviews.map(
          (review) => (

            <div
              key={review._id}
              style={{
                border:
                  "1px solid #ddd",
                padding:
                  "15px",
                marginBottom:
                  "15px",
                borderRadius:
                  "10px"
              }}
            >

              <h4>
                {review.userName}
              </h4>

              <p>
                {"⭐".repeat(
                  review.rating
                )}
              </p>

              <p>
                {review.comment}
              </p>

              <small>
                {new Date(
                  review.createdAt
                ).toLocaleDateString()}
              </small>

            </div>

          )
        )
      }

    </div>

  );

}

export default Reviews;