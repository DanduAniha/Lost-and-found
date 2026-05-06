import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  // fetch items from backend
  const fetchItems = () => {
    axios
      .get(`http://localhost:5000/api/items?search=${search}&type=${type}`)
      .then((res) => {
        setItems(res.data);
      })
      .catch((err) => console.log(err));
  };

  // load items when page loads
  useEffect(() => {
    fetchItems();
  }, []);

  // delete item
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/items/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert("Deleted successfully");

      setItems(items.filter((item) => item._id !== id));

    } catch (error) {
      console.log(error);
      alert("Not authorized");
    }
  };

  return (
    <div className="container">

      <h2>Home Page</h2>

      {/* Search Section */}
      <div className="search-bar">

        <input
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>

        <button onClick={fetchItems}>
          Search
        </button>

      </div>

      {/* Items */}
      {items.map((item) => (
        <div key={item._id} className="item-card">

          <h3>{item.title}</h3>

          <p>{item.description}</p>

          <p><strong>Type:</strong> {item.type}</p>

          {/* Image */}
          {item.image && (
            <img
              src={`http://localhost:5000/${item.image}`}
              alt={item.title}
              className="item-image"
            />
          )}

          <br /><br />

          {/* Delete button */}
          {localStorage.getItem("token") && (
            <button
              className="delete-btn"
              onClick={() => handleDelete(item._id)}
            >
              Delete
            </button>
          )}

        </div>
      ))}

    </div>
  );
}

export default Home;