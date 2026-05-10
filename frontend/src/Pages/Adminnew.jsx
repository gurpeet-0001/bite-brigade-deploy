import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function AdminPanel() {

    const [formData, setFormData] = useState({
        imageUrl: "",
        name: "",
        description: "",
        price: ""
    });

    const [items, setItems] = useState([]);

    // handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // ✅ FETCH ITEMS
    const fetchItems = async () => {
        try {
            const res = await axios.get("http://localhost:5001/fooditem", {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });

            setItems(res.data);

        } catch (error) {
            console.log("Fetch error:", error);
            toast.error("Failed to load items");
        }
    };

    // ✅ ADD ITEM
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.imageUrl || !formData.name || !formData.description || !formData.price) {
            toast.error("Please fill all fields");
            return;
        }

        try {
            await axios.post(
                "http://localhost:5001/fooditem",
                {
                    img_link: formData.imageUrl,
                    item: formData.name,
                    description: formData.description,
                    price: formData.price
                },
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            );

            toast.success("Item added");

            // clear form
            setFormData({
                imageUrl: "",
                name: "",
                description: "",
                price: ""
            });

            fetchItems();

        } catch (error) {
            console.log("Post error:", error);
            toast.error("Error adding item");
        }
    };

    // ✅ DELETE ITEM
    const deleteItem = async (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) return;

        try {
            await axios.delete(`http://localhost:5001/fooditem/${id}`, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });

            toast.success("Item deleted");
            fetchItems();

        } catch (error) {
            console.log("Delete error:", error);
            toast.error("Error deleting item");
        }
    };

    // load items
    useEffect(() => {
        fetchItems();
    }, []);

    return (
        <div className="p-6 max-w-4xl mx-auto bg-white">
            <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="mb-6 space-y-3">

                <input
                    name="name"
                    type="text"
                    placeholder="Item Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />

                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />

                <button
                    type="submit"
                    className="bg-black text-white px-4 py-2 rounded"
                >
                    Add Item
                </button>
            </form>

            {/* ITEMS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.length === 0 ? (
                    <p>No items added yet.</p>
                ) : (
                    items.map((item) => (
                        <div
                            key={item._id}
                            className="flex items-center justify-between border-b py-4"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-15 bg-gray-200 rounded">
                                    <img
                                        src={item.img_link}
                                        alt="food"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div>
                                    <h3 className="font-medium">{item.item}</h3>
                                    <p className="text-sm text-gray-500">
                                        ${item.price}
                                    </p>
                                </div>
                            </div>

                            <button
                                className="bg-red-500 px-3 py-1 text-white rounded-md"
                                onClick={() => deleteItem(item._id)}
                            >
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}