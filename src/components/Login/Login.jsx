import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Login() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
  const handleLogin = () => {
    const encryptedName = btoa(username);
    console.log(encryptedName);
    navigate(`/dashboard?user=${encryptedName}`);
  }

  return (
    <div>
      <h2>Login</h2>
      <input type="text" placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)} /><br /><br />
      <button onClick={handleLogin}>Go</button>
    </div>
  )
}

export default Login
