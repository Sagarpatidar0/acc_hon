const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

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

async function uploadData() {
  try {
    await Offer.deleteMany({});

    await Offer.insertMany([
      { id: 1, plan: 99,  data: '200MB', validity: '2 days',  SMS: 100, category: 'prepaid' },
      { id: 2, plan: 149, data: '2GB',   validity: '28 days', SMS: 300, category: 'prepaid' },
      { id: 3, plan: 249, data: '1.5GB', validity: '28 days', SMS: 600, category: 'prepaid' },
      { id: 4, plan: 399, data: '40GB',  validity: '30 days', SMS: 100, category: 'postpaid' },
      { id: 5, plan: 499, data: '75GB',  validity: '30 days', SMS: 200, category: 'postpaid' }
    ]);

    console.log('data inserted successfully');
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
}

uploadData();
