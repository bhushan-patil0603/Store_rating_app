const Rating = require('../models/Rating');
const Store = require('../models/Store');

const submitRating = async (req, res) => {
  const { storeId, rating } = req.body;
  
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }

  const existingRating = await Rating.findByUserAndStore(req.user.id, storeId);
  if (existingRating) {
    await Rating.update({ userId: req.user.id, storeId, rating });
    return res.json({ message: 'Rating updated successfully' });
  }

  await Rating.create({ userId: req.user.id, storeId, rating });
  res.status(201).json({ message: 'Rating submitted successfully' });
};

const getStoreRatings = async (req, res) => {
  const { storeId } = req.params;
  const ratings = await Rating.getByStoreId(storeId);
  res.json(ratings);
};

const totalRatings = async (req,res) => {
  const ratings = await Rating.getAllData();
  res.json(ratings)
}

module.exports = { submitRating, getStoreRatings, totalRatings };