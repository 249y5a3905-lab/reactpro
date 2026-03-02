import { Routes, Route } from "react-router-dom";
import Home from './Landing/Home';
import About from './Landing/About';
import Contact from './Landing/Contact';
import Register from './Landing/Register';
import Navbar from './Landing/Navbar';
import Services from './Landing/Services';
import logo from './logo.svg';


function App() {
  return (
    <div>
      <Navbar/>
       <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Register" element={<Register />} />
      </Routes>
    </div>
  );
}
 export default App;
