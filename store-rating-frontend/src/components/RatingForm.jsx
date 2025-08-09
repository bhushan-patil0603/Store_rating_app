import { useState, useEffect } from "react";
import { api } from "../lib/api";

function RatingForm({ storeId, user, onRatingSubmitted }) {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const fetchUserRating = async () => {
      try {
        const response = await api.get(`/api/ratings/store/${storeId}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        const userRating = response.data.find((r) => r.user_id === user.id);
        if (userRating) {
          setRating(userRating.rating);
        }
      } catch (error) {
        console.error("Error fetching rating:", error);
      }
    };
    fetchUserRating();
  }, [storeId, user]);

  const handleSubmit = async () => {
    try {
      await api.post(
        "/api/ratings",
        { storeId, rating },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      onRatingSubmitted();
      alert("Rating Submitted Successfully");
    } catch (error) {
      console.error("Error submitting rating:", error);
    }
  };

  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          onClick={() => setRating(value)}
          className={`text-lg sm:text-xl transition-colors ${
            rating >= value ? "text-yellow-400" : "text-slate-300 hover:text-yellow-300"
          }`}
          aria-label={`Rate ${value} star${value > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
      <button
        onClick={handleSubmit}
        className="ml-3 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md text-sm font-medium transition"
      >
        Update
      </button>
    </div>
  );
}

export default RatingForm;
