import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {FaPills,FaUser,FaEnvelope,FaLock} from "react-icons/fa";
import medicineImage from "../assets/medicine2.avif";
import { registerAPI } from "../Services/allAPI";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const registerUser = async (e) => {
    e.preventDefault();
    const user = { name, email, password};

    try {
      // Send user data to JSON Server
      const response = await registerAPI(user);
      console.log("Register response:", response);
      if (response.status === 201) {
        // Also store user in localStorage
        localStorage.setItem(
          "user",
          JSON.stringify(user)
        );
        alert("Registration successful");
        navigate("/");
      }
    } catch (error) {
      console.log("Registration error:", error);
      alert("Registration failed");
    }
  };

  return (

    <div className="auth-page" style={{backgroundImage: `url(${medicineImage})`}}>
      <div className="auth-card">
        <div className="auth-logo">
          <FaPills />
        </div>
        <h1>Create Account</h1>
        <p>Start managing your medicines</p>
        <form onSubmit={registerUser}>
          {/* NAME */}

          <div className="input-box">
            <FaUser />
            <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)}required/>
          </div>

          {/* EMAIL */}
          <div className="input-box">
            <FaEnvelope />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}required/>
          </div>

          {/* PASSWORD */}
          <div className="input-box">
            <FaLock />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}required/>
          </div>
          <button className="primary-btn" type="submit">Register</button>
        </form>

        <p className="bottom-text">Already have an account?<Link to="/">{" "}Login</Link></p>
      </div>
    </div>
  );
}
export default Register