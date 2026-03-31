import { Link } from "react-router-dom";

function Navbar(){

return(

<nav>

<h2>Online Voting System</h2>

<Link to="/">Home</Link> |
<Link to="/register">Register</Link> |
<Link to="/login">Login</Link> |
<Link to="/candidates">Candidates</Link> |
<Link to="/vote">Vote</Link> |
<Link to="/results">Results</Link>

</nav>

)

}

export default Navbar;