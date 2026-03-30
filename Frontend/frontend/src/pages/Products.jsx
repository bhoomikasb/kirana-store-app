import React, { useEffect, useState, useContext } from "react";
import { getProducts } from "../services/productService";
import { CartContext } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts().then((res) => setProducts(res.data));
  }, []);

const handleAddToCart = (product) => {
  const user = localStorage.getItem("user");

  console.log("User:", user); // 👈 ADD THIS

  if (!user) {
    console.log("Redirecting to login"); // 👈 ADD
    navigate("/login");
  } else {
    addToCart(product);
    navigate("/cart");
  }
};

  return (
    <div>
      <h2>Products</h2>

      <Link to="/cart">Go to Cart</Link>

      {products.map((p) => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>

          <button onClick={() => handleAddToCart(p)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Products;