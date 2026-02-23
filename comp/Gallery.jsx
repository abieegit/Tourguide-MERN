import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer from "./Footer";


const Gallery = () => {
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({ name: "", imageUrl: "" });

  // Fetch images from backend
  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/gallery");
      setImages(res.data);
    } catch (err) {
      console.error("Error fetching images", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.imageUrl) return alert("Fill all fields");

    try {
      const res = await axios.post("http://localhost:5000/api/gallery", formData);
      setImages([...images, res.data]); // update UI instantly
      setFormData({ name: "", imageUrl: "" }); // clear form
    } catch (err) {
      console.error("Error adding image", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 p-6">
      <div className="max-w-[1500px] mx-auto">

         {/* Gallery */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
           Gallery
        </h2>

        {/* Add Place Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-6 mb-10 flex flex-col sm:flex-row gap-4"
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Place Name"
            className="flex-1 border p-2 rounded"
          />
          <input
            type="text"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="Image URL"
            className="flex-1 border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Add Place
          </button>
        </form>

       

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-xl shadow-lg group"
            >
              <img
                src={img.imageUrl}
                alt={img.name}
                className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-50 transition-opacity duration-100">

                <span className="text-white text-lg font-semibold">{img.name}</span>
              </div>
            </div>
          ))}

        </div>
      </div>
      <Footer/>
    </div>

  );
};

export default Gallery;
