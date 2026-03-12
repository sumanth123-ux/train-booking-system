// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login(){

// const navigate = useNavigate();

// const [email,setEmail] = useState("");
// const [password,setPassword] = useState("");

// const loginUser = () => {

// const user = JSON.parse(localStorage.getItem("user"));

// if(user.email === email && user.password === password){

// navigate("/search");

// }else{

// alert("Invalid Login");

// }

// };

// return(

// <div className="container">

// <h2>Login</h2>

// <input
// placeholder="Email"
// value={email}
// onChange={(e)=>setEmail(e.target.value)}
// />

// <input
// type="password"
// placeholder="Password"
// value={password}
// onChange={(e)=>setPassword(e.target.value)}
// />

// <button onClick={loginUser}>
// Login
// </button>

// </div>

// )

// }

// export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login(){

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const loginUser = async () => {

try{

const response = await axios.post(

"http://localhost:8080/api/login",

{
email:email,
password:password
}

);

if(response.data){

alert("Login Successful");

navigate("/search");

}else{

alert("Invalid credentials");

}

}catch(error){

alert("Login failed");

}

};

return(

<div className="container">

<h2>Login</h2>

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

<button onClick={loginUser}>
Login
</button>

</div>

)

}

export default Login;