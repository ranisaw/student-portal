import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("student"));

    if (!user) {
      alert("Please Register First");
      return;
    }

    if (user.email === email && user.password === password) {

      
      localStorage.setItem("isLoggedIn", "true");

      alert("Login Successful");

      navigate("/dashboard");

    } else {

      alert("Invalid Email or Password");

    }

  };

  return (

    <div className="container">

      <div className="card">

        <h1>Student Login</h1>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p>

          Don't have an account?

          <Link to="/signup"> Register</Link>

        </p>

      </div>

    </div>

  );

}

export default Login;