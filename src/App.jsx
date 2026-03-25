import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import FlavorDetail from './pages/FlavorDetail';
import CustomCake from './pages/CustomCake';
import About from './pages/About';
import GiftCard from './pages/GiftCard';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flavor/:id" element={<FlavorDetail />} />
        <Route path="/custom-cake" element={<CustomCake />} />
        <Route path="/gift-card" element={<GiftCard />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
