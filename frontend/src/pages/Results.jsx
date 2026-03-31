function Results(){

  const storedResults = JSON.parse(localStorage.getItem("results")) || {};
  const myVote = localStorage.getItem("vote");

  // find winner
  let max = 0;
  let winner = "";

  for(let key in storedResults){
    if(storedResults[key] > max){
      max = storedResults[key];
      winner = key;
    }
  }

  return (
    <div>

      <h2>Results</h2>

      {Object.keys(storedResults).map((key)=>(
        <p key={key}>{key} : {storedResults[key]}</p>
      ))}

      <br/>

      <h3>🏆 Winner: {winner}</h3>
      <h3>🗳️ Your Vote: {myVote}</h3>

    </div>
  );
}

export default Results;