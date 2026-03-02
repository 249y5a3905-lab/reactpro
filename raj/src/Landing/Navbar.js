import React from "react";
import { BrowserRouter, Link } from "react-router-dom";
import "./Landing.css";

function App() {
  return (
    <div className="nav">
    
      <div className="n">
      <nav>
        <Link to="/Home">Home</Link> |{" "}
        <Link to="/About">About Us</Link> |{" "}
        <Link to="/Services">Services</Link> |{" "}
        <Link to="/Contact">Contact</Link> |{" "}
        <Link to="/Register">Register</Link>
      

        </nav>
        </div>
      
</div>
  );
}

export default App;


