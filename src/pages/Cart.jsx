
import React, { useState } from "react";

const Cart = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Produk A", qty: 1 },
    { id: 2, name: "Produk B", qty: 2 },
  ]);

  const updateQty = (id, change) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + change }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <div>
      <h2>Cart</h2>
      {items.map((item) => (
        <div key={item.id}>
          <span>{item.name}</span>
          <button onClick={() => updateQty(item.id, -1)}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => updateQty(item.id, 1)}>+</button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
