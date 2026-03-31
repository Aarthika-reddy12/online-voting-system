import { useState } from "react";

import { useNavigate } from "react-router-dom";

function Login() {

  const [name,setName]=useState("");
  const [password,setPassword]=useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
  e.preventDefault();

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (
    savedUser && savedUser.name === name &&
    savedUser.password === password
  ) {
    localStorage.setItem("isLoggedIn", "true");
    alert("Login Success");
    navigate("/candidates");
  } else {
    alert("User not registered. Please register first.");
  }
};

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input placeholder="Name" onChange={(e)=>setName(e.target.value)} />
        <br/><br/>
        <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
        <br/><br/>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;