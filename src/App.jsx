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

function App() {
  const cartItems = useSelector(state => state.cart);
  const cartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  
   let user = JSON.parse(localStorage.getItem("loggedInUser"));
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    window.location.reload();
  };


      const handleTestNotify = () => {
    Swal.fire({
      icon: "success",
      title: " Order Placed!",
      text: "Your order has been placed successfully.",
      showConfirmButton: true,
      confirmButtonText: "Track Order",
      confirmButtonColor: "#2563eb", 
      showCancelButton: true,
      cancelButtonText: "Close",
      cancelButtonColor: "#ef4444", 
      timer: 3000, 
      timerProgressBar: true,
    }).then((result) => {
      
      if (result.isConfirmed || result.dismiss === Swal.DismissReason.timer) {
        const duration = 1 * 1000; 
        const end = Date.now() + duration;

        (function frame() {
          confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 } 
          });
          confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 } 
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        })();
      }
    });
  };   


  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
   
      <nav className="navbar">
        <div className="navbar-logo">FreshFoods</div>
        <NavLink to="/">🏡Home</NavLink>
        <NavLink to="/veg">🥗Veg</NavLink>
        <NavLink to="/nonveg">🍗NonVeg</NavLink>
        <NavLink to="/juice">🍹Juice</NavLink>
        <NavLink to="/cart" >🛒Cart {cartQuantity}</NavLink> 
        <NavLink to="/orders">📦Orders</NavLink>

        <div className="auth-links">
          {user ? (
            <>
              <span style={{ color: 'white', marginRight: '10px' }}>Welcome {user.name}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
        <NavLink to="/register">Register</NavLink>
        <NavLink to="/login">Login</NavLink>
         </>
          )}
        </div>
      </nav>
          
      <div className="page">
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <button className="notify-btn" onClick={handleTestNotify}>Notify!</button>
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/juice" element={<Juice />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Orders" element={<Orders />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;