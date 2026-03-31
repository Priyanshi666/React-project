import React, { useState, useEffect } from 'react';

const Cart = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const cartData = JSON.parse(localStorage.getItem('cart')) || [];
    setItems(cartData);
  }, []);

  const clearCart = () => {
    localStorage.removeItem('cart');
    setItems([]);
  };

  return (
    <div>
      <h2>Your Shopping Cart</h2>
      {items.length === 0 ? <p>Cart is empty.</p> : (
        <>
          <button onClick={clearCart} style={{ marginBottom: '20px', color: 'red' }}>Clear Cart</button>
          {items.map((item, index) => (
            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '10px' }}>
              <span>{item.title}</span>
              <span>${item.price}</span>
            </div>
          ))}
          <h3>Total: ${items.reduce((acc, curr) => acc + curr.price, 0)}</h3>
        </>
      )}
    </div>
  );
};
export default Cart;