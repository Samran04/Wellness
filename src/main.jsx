import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home.jsx';
import Checkin from './pages/Checkin.jsx';
import Calm from './pages/Calm.jsx';
import Help from './pages/Help.jsx';
import './index.css';


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'checkin', element: <Checkin /> },
      { path: 'calm', element: <Calm /> },
      { path: 'help', element: <Help /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
