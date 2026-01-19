import React from 'react';
import './index.css'
import './test.css'
import Products from './pages/Products';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path ="/about" element={<About />}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
