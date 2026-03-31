import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div>
      <h2>Welcome to Online Voting System</h2>

      <button onClick={() => navigate("/register")}>
        Register
      </button>

      <button onClick={() => navigate("/login")}>
        Login
      </button>
    </div>
  );
}

export default Home;