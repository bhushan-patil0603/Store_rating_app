import { useState, useEffect } from 'react';
import { api } from '../lib/api';

function RatingForm({ storeId, user, onRatingSubmitted }) {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const fetchUserRating = async () => {
      try {
        const response = await api.get(`/api/ratings/store/${storeId}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        console.log("res..........",response)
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
      await api.post(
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
    <div className="">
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
        Update
      </button>
    </div>
  );
}

export default RatingForm;