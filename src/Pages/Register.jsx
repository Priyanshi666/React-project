import React, { useState } from 'react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registered:", formData);
    alert("Registration done!");
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left' }}>
        <input type="text" placeholder="Name" onChange={(e) => setFormData({...formData, name: e.target.value})} /><br/>
        <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} /><br/>
        <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} /><br/>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};
export default Register;
