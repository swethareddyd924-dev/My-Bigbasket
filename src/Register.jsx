import React from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
function Register() {
  const { register, handleSubmit, reset } = useForm();

  let registerLogics = (userdata) => {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(userdata);
    localStorage.setItem("users", JSON.stringify(users));
    Swal.fire({
  title: 'Success!',
  text: 'Registration successful!',
  icon: 'success',
  confirmButtonColor: '#4CAF50', 
  timer: 2000
});

    reset();
  };

  return (
    <div className="form-container">
      
      <form className="register-form" onSubmit={handleSubmit(registerLogics)}>
        <h2 className="form-title">Create Account</h2>
        <div className="input-group">
        <input
          type="text"
          placeholder="Enter Full Name"
          {...register("name", { required: true })}
        />
    
        <br></br>
       
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <br></br>

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br></br>

        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />
        <br></br>
        </div>

        <button className="submit-btn" type="submit"> Register </button>
      </form>
        
        <div> 
          <h3>Connect With Us</h3> 
          <p>Stay updated with recipes, promotions, and daily clean-eating tips.</p> 
          <div className="social-links-grid"> 
            <a><span role="img" aria-label="YouTube">📺</span>YouTube</a> 
            <a><span role="img" aria-label="WhatsApp">💬</span>WhatsApp</a> 
            <a><span role="img" aria-label="Instagram">📸</span>Instagram</a> 
            <a><span role="img" aria-label="Email">✉️</span>Email</a> 
          </div> 
          <div> 
            <p>© {new Date().getFullYear()} FreshFoods. All rights reserved.</p> 
            <p>Designed & Developed by <span>Swetha Reddy</span></p> 
          </div> 
        </div> 
      
    </div>
  );
}

export default Register;