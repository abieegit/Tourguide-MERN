import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

const Deals = () => {
  const [deals, setDeals] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/deals');
        if (!res.ok) throw new Error('Failed to load deals');
        const data = await res.json();
        setDeals(data);
      } catch (err) {
        setError(err.message || 'Error loading deals');
      } 
    };
    fetchDeals();
  }, []);

  const handleBookNow = (dealTitle) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!isLoggedIn) {
      navigate('/userlogin');
      return;
    }
    
    const user = JSON.parse(localStorage.getItem('user'));
    alert(`Booking confirmed for ${dealTitle}! We'll contact you soon at ${user.email}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-full mx-auto">

        {error && <p className="mb-4 text-red-600">{error}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {deals.map(deal => (
            <div key={deal._id} className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-102">
              <div className="h-56 overflow-hidden">
                <img 
                  src={deal.imageUrl} 
                  alt={deal.title}
                  className="w-full h-full object-cover" 
                />
              </div>

              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {deal.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {deal.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Starting from</span>
                  <span className="font-bold text-xl text-green-600">RS {deal.price}/-</span>
                </div>
                <button 
                  onClick={() => handleBookNow(deal.title)}
                  className="mt-4 w-full bg-green-600 hover:bg-green-700 hover:cursor-pointer text-white py-2 rounded-lg transition-colors"
                > Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      <Footer/>
    </div>
  );
};

export default Deals;