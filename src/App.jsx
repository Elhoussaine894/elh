import { Route, Routes } from 'react-router';
import Navbar from './components/Navbar.jsx';
import Home from './page/Home';
import Login from './page/LogIn.jsx';
import Signup from './page/SignUp.jsx';
import './App.css';


function App() {
  return (
    <div>
      <Navbar />


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<h1>About</h1>} />
        <Route path="/gallery" element={<h1>Gallery</h1>} />
        <Route path="/menu" element={<h1>Menu</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  );
}


export default App;