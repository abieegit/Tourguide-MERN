import React from "react";
import { Link } from "react-router-dom";
import Aboutus from "./Aboutus";
import Footer from "./Footer";

const Home = () => {
  return (
    <>
        <div className="homeimg bg-white p-12 text-center h-screen ">

          
          <h1 className="text-5xl text-6xl font-extrabold text-green-600 mt-60 mb-5">
            Your Next Adventure Awaits
          </h1>
          <p className="text-xl text-white max-w-2xl mx-auto mb-8 leading-relaxed font-bold">
            Find incredible travel deals, share your experiences, and connect with
            fellow explorers on TripBuddy.
          </p>
          <button className=" bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-green-800 duration-300 transform hover:scale-105">
            <Link to="/deals">Explore Deals</Link>
          </button>
        </div>

        <Aboutus/>
        <Footer/>
    </>

  );
};

export default Home;