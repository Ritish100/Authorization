import React , {useState} from "react";
function App(){
  const [login,setLogin] = useState(true);
  const [email,setEmail] = useState("");
  const [pass,setPass] = useState("");

  function submit(e){
    e.preventDefault();

    if(!email.includes("@")){
      alert("Invalid Email");
      return;
    }
    if(pass.length<6){
      alert("Password must have 6 characters");
      return;
    }
    alert(login ? "Login Success":"Signup Success");
  }
  return(
    <div style={{textAlign:"center",marginTop:"100px"}}>
      <h2>{login ? "Login": "Signup"}</h2>

      <form onSubmit={submit}>
        <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        />
        <br></br>

        <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPass(e.target.value)}
        />
        <br></br>

        <button>{login ? "Login":"Signup"}</button>
        <br/>
        <button onClick={() => setLogin(!login)}>
        Switch to {login ? "Signup" : "Login"}
        </button>
      </form>
    </div>
  );
}
export default App;