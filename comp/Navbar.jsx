import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Check if admin and user are logged in
  useEffect(() => {
    const checkStatus = () => {
      const isAdmin = localStorage.getItem('tb_is_admin') === 'true';
      const isUser = localStorage.getItem('isLoggedIn') === 'true';
      const userData = localStorage.getItem('user');
      
      setIsAdminLoggedIn(isAdmin);
      setIsUserLoggedIn(isUser);
      setUser(userData ? JSON.parse(userData) : null);
    };
    
    checkStatus();
    
    window.addEventListener('storage', checkStatus);
    
    return () => {
      window.removeEventListener('storage', checkStatus);
    };
  }, []);

  // User logout function
  const handleUserLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    setIsUserLoggedIn(false);
    setUser(null);
    navigate('/');
  };

  // ------------------------------------------------This is for responsivness
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white rounded-2xl z-[1] shadow-lg p-4 sticky top-0">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <box-icon name='trip' animation='tada' ></box-icon>
          <span className="text-xl font-bold text-gray-800">TripBuddy</span>
        </div>


        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-600 hover:text-green-600 font-bold">
            Home
          </Link>
          <Link to="/deals" className="text-gray-600 hover:text-green-600 font-bold">
            Deals
          </Link>
          <Link to="/gallery" className="text-gray-600 hover:text-green-600 font-bold">
            Gallery
          </Link>
          <Link to="/contactus" className="text-gray-600 hover:text-green-600 font-bold">
            Contact 
          </Link>
          {isAdminLoggedIn ? (
            <Link to="/dashboard" className="text-gray-600 hover:text-green-600 font-bold">
              Admin
            </Link>
          ) : (
            <Link to="/admin" className="text-gray-600 hover:text-green-600  font-bold">
              Admin
            </Link>
          )}
          
          {isUserLoggedIn ? (
            <div className="flex items-center space-x-3">
              <span className="text-gray-600">{user?.name}</span>
              <button 
                onClick={handleUserLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-red-800 shadow-xl transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/userlogin">
              <button className="bg-green-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-green-800 shadow-xl transition">
                Login / Signup
              </button>
            </Link>
          )}
        </div>


        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu} className="text-gray-600 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>


      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden mt-4`}>
        <div className="flex flex-col space-y-2">
          <Link to="/" className="block text-gray-600 hover:text-green-600 font-medium py-2">
            Home
          </Link>
          <Link to="/deals" className="block text-gray-600 hover:text-green-600 font-medium py-2">
            Deals
          </Link>
          <Link to="/gallery" className="block text-gray-600 hover:text-green-600 font-medium py-2">
            Gallery
          </Link>
          <Link to="/aboutus" className="block text-gray-600 hover:text-green-600 font-medium py-2">
            About Us
          </Link>
          <Link to="/contactus" className="block text-gray-600 hover:text-green-600 font-medium py-2">
            Contact Us
          </Link>
          {isAdminLoggedIn ? (
            <Link to="/dashboard" className="block text-gray-600 hover:text-green-600 font-medium py-2">
              Dashboard
            </Link>
          ) : (
            <Link to="/admin" className="block text-gray-600 hover:text-red-600 font-medium py-2">
              Admin Login
            </Link>
          )}
          {isUserLoggedIn ? (
            <div className="mt-2">
              <div className="text-gray-600 mb-2">Welcome, {user?.name}</div>
              <button 
                onClick={handleUserLogout}
                className="w-full bg-red-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-red-800 shadow-xl transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/userlogin">
              <button className="w-full bg-green-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-green-800 shadow-xl transition mt-2">
                Login / Signup
              </button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;