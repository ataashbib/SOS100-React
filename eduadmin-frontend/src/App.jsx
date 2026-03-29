import { useState } from 'react';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';
import './App.css';

export default function App() {
  const [user, setUser] = useState(null);

  function handleLoginSuccess(data) {
    setUser({
      name:  data.name,
      role:  data.role,
      token: data.token,
    });
  }

  function handleLogout() {
    setUser(null);
  }

  return user
    ? <Dashboard user={user} onLogout={handleLogout} />
    : <LoginForm onLoginSuccess={handleLoginSuccess} />;
}