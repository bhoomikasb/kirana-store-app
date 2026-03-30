import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { placeOrder } from "../services/orderService";
import "../styles.css";

const Cart = () => {
  const { cart, clearCart } = useContext(CartContext);

  const handleOrder = () => {
    const orderData = {
      customer: 1,
      items: cart.map((item) => ({
        product: item.id,
        quantity: item.quantity,
      })),
    };

    placeOrder(orderData).then(() => {
      alert("Order placed successfully ✅");
      clearCart();
    });
  };

  return (
    <div className="container">
      <h2>Your Cart 🛒</h2>

      {cart.map((item, index) => (
        <div className="card" key={index}>
          <p>{item.name}</p>
          <p>₹{item.price} × {item.quantity}</p>
        </div>
      ))}

      {cart.length > 0 && (
        <button className="button" onClick={handleOrder}>
          Place Order
        </button>
      )}
    </div>
  );
};

export default Cart;