import React from 'react';
import { Link } from 'react-router-dom'; // Sirf ek baar hona chahiye

const Navbar = () => {
  const navStyle = {
    display: 'flex',
    gap: '20px',
    padding: '15px 30px',
    background: '#222',
    color: '#fff',
    alignItems: 'center'
  };

  return (
    <nav style={navStyle}>
      <h2 style={{ margin: 0, flexGrow: 1 }}>E-Store</h2>
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
      <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>Cart</Link>
      <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
      <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
    </nav>
  );
};

export default Navbar;