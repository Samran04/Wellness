import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link, Outlet, useNavigate } from 'react-router-dom';

function eraseNow() {
  localStorage.clear();
  alert('All local data erased.');
}

function App() {
  const nav = useNavigate();
  return (
    <div className="wrap">
      <header className="header">
        <h1 onClick={() => nav('/')} className="brand">Error 404 — Student Wellbeing</h1>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/checkin">Check‑in</Link>
          <Link to="/calm">Calm</Link>
          <Link to="/help">Help</Link>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <button className="danger" onClick={eraseNow}>Erase Now</button>
        <span className="note">Erases mood logs and notes stored on this device.</span>
      </footer>
    </div>
  );
}

export default App
