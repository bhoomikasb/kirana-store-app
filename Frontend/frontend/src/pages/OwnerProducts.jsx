import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

const OwnerProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: ""
  });
  const [editId, setEditId] = useState(null);

  if (role !== "owner") {
    return <h2>Access Denied 🚫</h2>;
  }

  const fetchProducts = () => {
    API.get("products/")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = () => {
  if (editId) {
    // ✏️ UPDATE PRODUCT (THIS IS WHERE YOUR LINE GOES)
    API.put(`products/update/${editId}/`, form)
      .then(() => {
        fetchProducts();
        setEditId(null);
        setForm({ name: "", price: "", quantity: "" });
      })
      .catch((err) => console.log(err));
  } else {
    // ➕ ADD PRODUCT
    API.post("products/add/", form)
      .then(() => {
        fetchProducts();
        setForm({ name: "", price: "", quantity: "" });
      })
      .catch((err) => console.log(err));
  }
};

  const handleDelete = (id) => {
    API.delete(`products/delete/${id}/`).then(fetchProducts);
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      price: product.price,
      quantity: product.quantity
    });
    setEditId(product.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Owner Product Management 🏪</h2>

      <Link to="/dashboard">← Back to Dashboard</Link>

      <h3>{editId ? "Update Product" : "Add Product"}</h3>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
      <input name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} />

      <br /><br />

      <button onClick={handleSubmit}>
        {editId ? "Update" : "Add"}
      </button>

      <h3>All Products</h3>

      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p>{p.name} - ₹{p.price}</p>

          <button onClick={() => handleEdit(p)}>Edit</button>
          <button onClick={() => handleDelete(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default OwnerProducts;