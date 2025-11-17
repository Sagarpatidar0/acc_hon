import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  const [category, setCategory] = useState('prepaid');
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    fetchOffers(category);
  }, [category]);

  const fetchOffers = async (cat) => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/offers`, {
        params: { category: cat },
      });
      setOffers(res.data);
    } catch (err) {
      console.error('Error fetching offers', err);
    }
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header className="bg-yellow-400 py-6 shadow">
        <h1 className="text-center text-3xl font-bold text-orange-700">AirVoice Ltd</h1>
      </header>

      <main className="flex-1 flex flex-col items-center mt-10">
        <h2 className="text-lg mb-4">Choose a Category</h2>
        <div className="flex items-center space-x-6 mb-8">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              value="prepaid"
              checked={category === 'prepaid'}
              onChange={handleCategoryChange}
            />
            <span>Prepaid</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              value="postpaid"
              checked={category === 'postpaid'}
              onChange={handleCategoryChange}
            />
            <span>Postpaid</span>
          </label>
        </div>

        <div className="w-11/12 md:w-3/4 lg:w-1/2">
          <table className="min-w-full bg-white shadow-md rounded overflow-hidden">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-2 text-left">Recharge Plan</th>
                <th className="px-4 py-2 text-left">Data</th>
                <th className="px-4 py-2 text-left">Validity</th>
                <th className="px-4 py-2 text-left">SMS</th>
              </tr>
            </thead>
            <tbody>
              {offers.map((offer) => (
                <tr key={offer.id} className="even:bg-gray-100">
                  <td className="px-4 py-2">₹{offer.plan}.00</td>
                  <td className="px-4 py-2">{offer.data}</td>
                  <td className="px-4 py-2">{offer.validity}</td>
                  <td className="px-4 py-2">{offer.SMS}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default App;
