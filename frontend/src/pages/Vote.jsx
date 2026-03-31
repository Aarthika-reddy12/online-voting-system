import { useNavigate } from "react-router-dom";

function Vote(){

  const navigate = useNavigate();

  const vote = (party) => {

    // save vote
    localStorage.setItem("vote", party);

    // count votes
    let results = JSON.parse(localStorage.getItem("results")) || {
      BRS: 0,
      Congress: 0,
      BJP: 0
    };

    results[party] += 1;

    localStorage.setItem("results", JSON.stringify(results));

    alert("Vote Submitted");

    navigate("/results");
  };

  return (
    <div>

      <h2>Vote Here</h2>

      <button onClick={()=>vote("BRS")}>Vote BRS</button>
      <br/><br/>

      <button onClick={()=>vote("Congress")}>Vote Congress</button>
      <br/><br/>

      <button onClick={()=>vote("BJP")}>Vote BJP</button>

    </div>
  );
}

export default Vote;