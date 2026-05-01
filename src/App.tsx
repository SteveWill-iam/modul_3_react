import { useState } from 'react';
import axios from 'axios';
import isEmail from './utils/isEmail';
import PostList from './PostList';

// Membuat instance axios untuk konfigurasi global
const api = axios.create({
  baseURL: 'http://localhost:5173/api',
});

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = async () => {
    if (!isEmail(email)) {
      alert("Email is not valid");
      return;
    }

    try {
      const response = await api.post('/auth/login', { email, password });
      
      if (response.status === 200) {
        setIsLoggedIn(true);
      }
    } catch (error) {
      alert("Login failed: " + (axios.isAxiosError(error) ? error.response?.data.message : "Server Error"));
    }
  }

  const logout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  }

  if (isLoggedIn) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <div>
            <h4 className="text-2xl font-bold text-gray-800">Welcome Back!</h4>
            <p className="text-sm text-gray-500">Logged in as: <strong>{email}</strong></p>
          </div>
          <button 
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
        <PostList />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h4 className="text-2xl font-bold mb-6 text-center">Login</h4>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input 
              type="text"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input 
              type="password"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <button 
            onClick={login}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  )
}

export default App;
