import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function PostItem() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    type: ""
  });
  useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
  }
}, []);

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // Add text fields
    Object.keys(form).forEach(key => {
      formData.append(key, form[key]);
    });

    // Add image
    formData.append("image", image);

    try {
      await axios.post(
        "http://localhost:5000/api/items",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert("Item Posted Successfully");
      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Error Posting Item");
    }
  };

  return (
    <div>
      <h2>Post Item</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} />
        <br /><br />

        <input name="description" placeholder="Description" onChange={handleChange} />
        <br /><br />

        <input name="category" placeholder="Category" onChange={handleChange} />
        <br /><br />

        <input name="location" placeholder="Location" onChange={handleChange} />
        <br /><br />

        <select name="type" onChange={handleChange}>
          <option value="">Select Type</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
        <br /><br />

        <input type="file" onChange={handleImageChange} />
        <br /><br />

        <button type="submit">Post Item</button>
      </form>
    </div>
  );
}

export default PostItem;