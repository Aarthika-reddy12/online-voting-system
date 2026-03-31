import { useNavigate } from "react-router-dom";

function Candidates() {

  const navigate = useNavigate();

  const candidates = [
    { id: 1, name: "BRS" },
    { id: 2, name: "Congress" },
    { id: 3, name: "BJP" }
  ];

  return (
    <div>
      <h2>Candidates List</h2>

      {candidates.map((c) => (
        <div key={c.id}>
          <h3>{c.name}</h3>
        </div>
      ))}

      <button onClick={() => navigate("/vote")}>
        Next
      </button>
    </div>
  );
}

export default Candidates;