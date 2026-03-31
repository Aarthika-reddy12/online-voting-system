import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const [name,setName]=useState("");
  const [voterId,setVoterId]=useState("");
  const [aadhaar,setAadhaar]=useState("");
  const [password,setPassword]=useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const user = { name, voterId, aadhaar, password };

    // store in browser
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registered Successfully");
    navigate("/login");
  };

  return (
    <div>
      <h2>Register</h2>

      <form onSubmit={handleRegister}>

        <input placeholder="Name" onChange={(e)=>setName(e.target.value)} />
        <br/><br/>

        <input placeholder="Voter ID" onChange={(e)=>setVoterId(e.target.value)} />
        <br/><br/>

        <input placeholder="Aadhaar Number" onChange={(e)=>setAadhaar(e.target.value)} />
        <br/><br/>

        <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
        <br/><br/>

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default Register;