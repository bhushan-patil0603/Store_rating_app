import { useState, useEffect } from 'react';
import axios from 'axios';

function RatingForm({ storeId, user, onRatingSubmitted }) {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const fetchUserRating = async () => {
      try {
        const response = await axios.get(`/api/ratings/store/${storeId}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        const userRating = response.data.find((r) => r.user_id === user.id);
        if (userRating) {
          setRating(userRating.rating);
        }
      } catch (error) {
        console.error('Error fetching rating:', error);
      }
    };
    fetchUserRating();
  }, [storeId, user]);

  const handleSubmit = async () => {
    try {
      await axios.post(
        '/api/ratings',
        { storeId, rating },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      onRatingSubmitted();
    } catch (error) {
      console.error('Error submitting rating:', error);
    }
  };

  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          onClick={() => setRating(value)}
          className={`p-1 ${rating >= value ? 'text-yellow-400' : 'text-gray-400'}`}
        >
          ★
        </button>
      ))}
      <button
        onClick={handleSubmit}
        className="ml-2 bg-blue-600 text-white px-2 py-1 rounded"
      >
        Submit
      </button>
    </div>
  );
}

export default RatingForm;