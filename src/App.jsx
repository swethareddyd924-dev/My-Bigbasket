import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify"; 
import Swal from "sweetalert2";
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Cart from "./Cart";
import Juice from "./Juice";
import "./App.css";
import 'react-toastify/dist/ReactToastify.css';
import confetti from 'canvas-confetti';
import Orders from "./Order";
import Register from "./Register";
import Login from "./Login";
import { useState } from "react";
import About from "./About";
import Contact from "./Contact";

function App() {
   
   const [isOpen, setIsOpen] = useState(false);
  const cartItems = useSelector(state => state.cart);
  const cartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  
   let user = JSON.parse(localStorage.getItem("loggedInUser"));
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    window.location.reload();
  };
  return (
    <BrowserRouter>
    <ToastContainer position="top-right"autoClose={2000}/>
      <nav className="navbar">
        <div className="navbar-logo">FreshFoods</div>
        <NavLink to="/">🏡Home</NavLink>
        <NavLink to="/veg">🥗Veg</NavLink>
        <NavLink to="/nonveg">🍗NonVeg</NavLink>
        <NavLink to="/juice">🍹Juice</NavLink>
        <NavLink to="/cart" >🛒Cart {cartQuantity}</NavLink> 
        <NavLink to="/orders">📦Orders</NavLink>
        <NavLink to="/About">ℹ️  About</NavLink>
         <NavLink to="/Contact"> ☎️ Contact</NavLink>
        <div 
          className="nav-dropdown"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
        >
          <button className="dropdown-btn">👤 Accout</button>
          
          {isOpen && (
            <div className="dropdown-menu">
              <NavLink to="/Register" onClick={() => setIsOpen(false)}>📥 Register</NavLink>
              <NavLink to="/login" onClick={() => setIsOpen(false)}>➜] Login</NavLink>
            </div>
          )}
        </div>
        
      </nav>
          
     
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/juice" element={<Juice />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Orders" element={<Orders />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          
        </Routes>

        {/* Structured Footer Section */}
      <footer className="freshfoods-footer">
        <div className="footer-grid">
          <div className="footer-column brand-info">
            <h3>FreshFoods</h3>
            <p>Our team is made up of professionals dedicated to excellence. We value collaboration, creativity, and commitment in everything we do.</p>
            <div className="social-icons-container">
              
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/28/Instagram_logo.png" alt="Instagram" width="40" height="40" />
          <img src="https://www.pngall.com/wp-content/uploads/13/Facebook-White-Logo.png" alt="Facebook" width="40" height="40" />
          <img src="https://static.vecteezy.com/system/resources/previews/065/386/830/non_2x/youtube-logo-white-circle-outline-icon-yt-app-editable-transparent-background-premium-social-media-design-for-digital-download-free-png.png" alt="YouTube" width="60" height="60" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Twitter_logo.png" alt="Twitter" width="40" height="40" />
        </div>
          </div>

          <div className="footer-column links-col">
            <h4>Quick Links</h4>
            <ul>
              <li><span onClick={() => navigate('/')}>Home</span></li>
              <li><span onClick={() => navigate('/About')}>About Us</span></li>
              <li><span onClick={() => navigate('/contact')}>Contact</span></li>
            </ul>
          </div>

          <div className="footer-column links-col">
            <h4>Menu</h4>
            <ul>
              <li><span onClick={() => navigate('/veg')}>Pure Veg</span></li>
              <li><span onClick={() => navigate('/nonveg')}>Non-Veg</span></li>
              <li><span onClick={() => navigate('/juice')}>Juice</span></li>
              
            </ul>
          </div>

          <div className="footer-column contact-col">
            <h4>Contact Us</h4>
            <p>📍 2060 Food Street, Food Tasty City</p>
            <p>📞 Phone: +91 8688260791</p>
            <p>✉️ Email: support@freshfoods.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 freshfood. All Rights Reserved.</p>
        </div>
      </footer>
     
   </BrowserRouter>
  
       
  );
}

export default App;