import React from "react";
import { useCart } from "../context/CartContext";

const CartSummary = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();

  return (
    <div>
      <h2>🛍️ Cart Items</h2>

      {cart.length === 0 && <p>Cart is empty 😢</p>}

      {cart.map((item) => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <strong>{item.name}</strong> - ₹{item.price} × {item.quantity}

          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            style={{ marginLeft: "10px" }}
          >
            +
          </button>

          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            style={{ marginLeft: "5px" }}
          >
            -
          </button>

          <button
            onClick={() => removeFromCart(item.id)}
            style={{ marginLeft: "10px" }}
          >
            ❌ Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default CartSummary;
