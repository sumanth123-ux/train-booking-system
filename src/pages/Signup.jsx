// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Signup(){

// const navigate = useNavigate();

// const [name,setName] = useState("");
// const [email,setEmail] = useState("");
// const [password,setPassword] = useState("");

// const registerUser = () => {

// const user = { name,email,password };

// localStorage.setItem("user",JSON.stringify(user));

// alert("Registered Successfully");

// navigate("/login");

// };

// return(

// <div className="container">

// <h2>Signup</h2>

// <input placeholder="Name"
// value={name}
// onChange={(e)=>setName(e.target.value)}
// />

// <input placeholder="Email"
// value={email}
// onChange={(e)=>setEmail(e.target.value)}
// />

// <input type="password"
// placeholder="Password"
// value={password}
// onChange={(e)=>setPassword(e.target.value)}
// />

// <button onClick={registerUser}>
// Register
// </button>

// </div>

// )

// }

// export default Signup;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Signup(){

const navigate = useNavigate();

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const registerUser = async () => {

try{

await axios.post("http://localhost:8080/api/signup",{

name:name,
email:email,
password:password

});

alert("Registration Successful");

navigate("/login");

}catch(error){

alert("Error registering user");

}

};

return(

<div className="container">

<h2>Signup</h2>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={registerUser}>
Register
</button>

</div>

)

}

export default Signup;