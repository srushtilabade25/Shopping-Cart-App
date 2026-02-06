import React from "react";
import ProductCard from "./components/ProductCard";
import CartSummary from "./components/CartSummary";

const App = () => {
  const products = [
    { id: 1, name: "T-Shirt", price: 500 },
    { id: 2, name: "Shoes", price: 2000 },
    { id: 3, name: "Bag", price: 1500 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Shopping Cart App</h1>

      <h2>Products</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <hr style={{ margin: "20px 0" }} />

      <CartSummary />
    </div>
  );
};

export default App;
