import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [deals, setDeals] = useState([]);
  const [queries, setQueries] = useState([]);
  const [newDeal, setNewDeal] = useState({
    title: "",
    description: "",
    price: "",
    imageUrl: "",
  });

  const [editingId, setEditingId] = useState("");
  const [editingDeal, setEditingDeal] = useState({
    title: "",
    description: "",
    price: "",
    imageUrl: "",
  });

  // Check admin & fetch data
  useEffect(() => {
    const isAdmin = localStorage.getItem("tb_is_admin") === "true";
    if (!isAdmin) {
      navigate("/admin", { replace: true });
      return;
    }

    fetch("http://localhost:5000/api/deals")
      .then((res) => res.json())
      .then((data) => setDeals(data));

    fetch("http://localhost:5000/api/contact")
      .then((res) => res.json())
      .then((data) => setQueries(data));
  }, [navigate]);

  // Handle form input
  const handleChange = (e) => {
    setNewDeal({ ...newDeal, [e.target.name]: e.target.value });
  };

  // Add new deal
  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/deals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newDeal),
    })
      .then((res) => res.json())
      .then((data) => {
        setDeals([data, ...deals]);
        setNewDeal({ title: "", description: "", price: "", imageUrl: "" });
      });
  };

  // Delete deal
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/api/deals/${id}`, { method: "DELETE" }).then(
      () => setDeals(deals.filter((d) => d._id !== id))
    );
  };

  // Start editing
  const startEdit = (deal) => {
    setEditingId(deal._id);
    setEditingDeal({
      title: deal.title,
      description: deal.description,
      price: deal.price,
      imageUrl: deal.imageUrl,
    });
  };

  // Save edited deal
  const saveEdit = (id) => {
    fetch(`http://localhost:5000/api/deals/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingDeal),
    })
      .then((res) => res.json())
      .then((updated) => {
        setDeals(deals.map((d) => (d._id === id ? updated : d)));
        setEditingId("");
        setEditingDeal({ title: "", description: "", price: "", imageUrl: "" });
      });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId("");
    setEditingDeal({ title: "", description: "", price: "", imageUrl: "" });
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("tb_is_admin");
    navigate("/admin", { replace: true });
  };

  return (
    <div className=" w-full p-6 bg-gray-100">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6 mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-6 ">
        {/* Add Deal */}
        <div className=" bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4 text-center">Add Deal</h2>
          <form onSubmit={handleSubmit} className="space-y-3 mt-10">
            <input
              name="title"
              placeholder="Title"
              value={newDeal.title}
              onChange={handleChange}
              className="w-full p-2 py-5 border rounded"
              required
            />
            <textarea
              name="description"
              placeholder="Description"
              value={newDeal.description}
              onChange={handleChange}
              className="w-full p-2 py-5 border rounded"
              required
            />
            <input
              name="price"
              placeholder="Price"
              value={newDeal.price}
              onChange={handleChange}
              className="w-full p-2 py-5 border rounded"
              required
            />
            <input
              name="imageUrl"
              placeholder="Image URL"
              value={newDeal.imageUrl}
              onChange={handleChange}
              className="w-full p-2 py-5 border rounded"
              required
            />
            <button
              type="submit"
              className="w-full mt-10 bg-green-600 hover:bg-red-800 text-white font-bold py-10 rounded"
            >
              Launch...
            </button>
          </form>
        </div>

        {/* Deals */}
        <div className="w-1/2 bg-white p-6 rounded-lg shadow max-h-[600px] overflow-y-auto">
          <h2 className="text-xl font-bold mb-4 text-center">Deals</h2>
          {deals.length === 0 ? (
            <p className="text-gray-500">No deals available</p>
          ) : (
            deals.map((deal) => (
              <div
                key={deal._id}
                className="border-b py-4 flex gap-4 items-start"
              >
                {editingId === deal._id ? (
                  <div className="flex-1 space-y-2">
                    <input
                      className="w-full p-2 border rounded"
                      value={editingDeal.title}
                      onChange={(e) =>
                        setEditingDeal({
                          ...editingDeal,
                          title: e.target.value,
                        }) }/>
                    <textarea
                      className="w-full p-2 border rounded"
                      value={editingDeal.description}
                      onChange={(e) =>
                        setEditingDeal({
                          ...editingDeal,
                          description: e.target.value,
                        })
                      }
                    />
                    <input
                      className="w-full p-2 border rounded"
                      value={editingDeal.price}
                      onChange={(e) =>
                        setEditingDeal({
                          ...editingDeal,
                          price: e.target.value,
                        })
                      }
                    />
                    <input
                      className="w-full p-2 border rounded"
                      value={editingDeal.imageUrl}
                      onChange={(e) =>
                        setEditingDeal({
                          ...editingDeal,
                          imageUrl: e.target.value,
                        })
                      }
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => saveEdit(deal._id)}
                        className="px-3 py-1 bg-green-600 text-white rounded"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="px-3 py-1 bg-gray-400 text-white rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <img
                      src={deal.imageUrl}
                      alt={deal.title}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">
                        {deal.title}{" "}
                        <span className="text-gray-500">(RS {deal.price})</span>
                      </p>
                      <p className="text-gray-700 text-sm">
                        {deal.description}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() => startEdit(deal)}
                          className="px-3 py-1 bg-blue-600 text-white rounded"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(deal._id)}
                          className="px-3 py-1 bg-red-600 text-white rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* --------------------------------------------------------------------------------------------User query */}
      <div className="bg-white p-6 rounded-lg shadow mt-6 max-h-[300px] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4 text-center">Contact Queries</h2>
        {queries.length === 0 ? (
          <p className="text-gray-500">No queries found</p>
        ) : (
          queries.map((q) => (
            <div key={q._id} className="border-b py-3">
              <p className="font-semibold">
                {q.name} <span className="text-gray-500">({q.email})</span>
              </p>
              <p className="text-sm">Subject: {q.subject}</p>
              <p className="text-gray-700">{q.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
