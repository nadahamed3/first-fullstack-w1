import React from 'react';
import ReactDOM from 'react-dom/client';
import Home from './pages/home';
import About from './pages/about';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Home />
    <About />
  </React.StrictMode>
);

