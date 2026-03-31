import React, { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logged in as ${email}`);
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" required style={{ width: '100%', padding: '10px', margin: '10px 0' }} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" required style={{ width: '100%', padding: '10px', margin: '10px 0' }} />
        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none' }}>Submit</button>
      </form>
    </div>
  );
};
export default Login;