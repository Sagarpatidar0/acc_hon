const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:3000' }));

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const offerSchema = new mongoose.Schema({
  id: Number,
  plan: Number,
  data: String,
  validity: String,
  SMS: Number,
  category: String
});

const Offer = mongoose.model('Offer', offerSchema, 'offers');

app.get('/api/offers', async (req, res) => {
  const category = req.query.category;
  const filter = category ? { category } : {};

  try {
    const offers = await Offer.find(filter).sort({ plan: 1 });
    res.json(offers);
  } catch (err) {
    res.status(500).json({ message: 'server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('Server running on port', PORT);
});
