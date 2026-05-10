import axios from "axios";
import React, { useState } from "react";

const Admin = () => {
  const [formData, setFormData] = useState({
    imageUrl: "",
    name: "",
    description: "",
    price: ""
  });

  const [items, setItems] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.imageUrl || !formData.name || !formData.description || !formData.price) {
      alert("Please fill all fields");
      return;
    }

    try {
        const ress = axios.post('https://bitebrigade-backend-vercel.vercel.app/fooditem',{img_link:formData.imageUrl , item: formData.name , description: formData.description, price : formData.price})
        alert(ress.message)

    } catch (error) {
        console.log('error posting fooditem: err : ' + error);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "500px", margin: "auto" ,background:"white"}}>
      <h2>Admin Panel - Add Item</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Image URL:</label>
          <input
            type="text"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />
        </div>

        <div>
          <label>Item Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />
        </div>

        <div>
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />
        </div>

        <div>
          <label>Price:</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />
        </div>

        <button type="submit">Add Item</button>
      </form>

      <hr />

      <h3>Preview Items</h3>

      {items.map((item, index) => (
        <div key={index} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <img src={item.imageUrl} alt={item.name} style={{ width: "100px" }} />
          <h4>{item.name}</h4>
          <p>{item.description}</p>
          <p>₹ {item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Admin;
