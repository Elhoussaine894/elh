import { Route, Routes } from 'react-router';
import Navbar from './components/Navbar.jsx';
import './App.css';
import Home from './page/Home';
import Caraousel from './components/Caraousel.jsx';
import Header from './components/Header.jsx';
import WhatWeDo from './components/WhatWeDo.jsx';
function App() {
  return (
    <div>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<h1>About</h1>} />
        <Route path="/gallery" element={<h1>Gallery</h1>} />
        <Route path="/menu" element={<h1>Menu</h1>} />
      </Routes>
    </div>
    
  )
}

export default App;
