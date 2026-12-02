import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPills, FaEnvelope, FaLock } from "react-icons/fa";
import medicineImage from "../assets/medicine1.jpg";

function Login() {
   const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const loginUser = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate("/dashboard");
    } else {
      alert("Please enter email and password");
    }
  };
  return (
    <>
     <div className="auth-page" style={{ backgroundImage: `url(${medicineImage})` }}>
      <div className="auth-card">
        <div className="auth-logo">
          <FaPills />
        </div>
        <h1>MediTime</h1>
        <p>Medicine Reminder</p>
        <form onSubmit={loginUser} autoComplete="off">
          <div className="input-box">
            <FaEnvelope />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
          </div>
          <div className="input-box">
            <FaLock />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
          </div>
          <button className="primary-btn">Login</button>
        </form>
        <p className="bottom-text">Don't have an account?
          <Link to="/register"> Register</Link>
        </p>
      </div>
    </div>
    </>
  )
}

export default Login