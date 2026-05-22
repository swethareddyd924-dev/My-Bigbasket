import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
  let { register, handleSubmit, reset } = useForm();
  let navigate = useNavigate(); 
  let loginLogics = (loginData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = registeredUsers.find(user =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    if(validUser)
    {
        navigate("/");
	   window.location.reload();
    }
    else{
       alert("login Fail Please wake up check code")
    }
  }
  return (
    <>
       <h1 className="orders-title">Login</h1>
      <form onSubmit={handleSubmit(loginLogics)}>
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        <button type="submit">Login</button>
      </form>
    </>
  );
}

export default Login;