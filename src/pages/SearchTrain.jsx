// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function SearchTrain(){

// const navigate = useNavigate();

// const [source,setSource] = useState("");
// const [dest,setDest] = useState("");
// const [date,setDate] = useState("");
// const [trainClass,setTrainClass] = useState("");
// const [quota,setQuota] = useState("");

// const [results,setResults] = useState([]);

// const trains = [
// { id:1,name:"Express 101",source:"vizag",dest:"hyderabad",seats:10 },
// { id:2,name:"Superfast 201",source:"vizag",dest:"hyderabad",seats:5 }
// ];

// const searchTrain = () => {

// const filtered = trains.filter(
// (t)=> t.source === source.toLowerCase() &&
// t.dest === dest.toLowerCase()
// );

// setResults(filtered);

// };

// return(

// <div className="container">

// <h2>Search Train</h2>

// <input
// placeholder="Source"
// value={source}
// onChange={(e)=>setSource(e.target.value)}
// />

// <input
// placeholder="Destination"
// value={dest}
// onChange={(e)=>setDest(e.target.value)}
// />

// <input
// type="date"
// value={date}
// onChange={(e)=>setDate(e.target.value)}
// />

// <select
// value={trainClass}
// onChange={(e)=>setTrainClass(e.target.value)}
// >
// <option value="">Select Class</option>
// <option>AC</option>
// <option>Sleeper</option>
// </select>

// <select
// value={quota}
// onChange={(e)=>setQuota(e.target.value)}
// >
// <option value="">Select Quota</option>
// <option>General</option>
// <option>Tatkal</option>
// </select>

// <button onClick={searchTrain}>
// Search
// </button>

// {/* SHOW TRAINS ONLY AFTER SEARCH */}

// {results.length > 0 && (

// <div className="train-list">

// {results.map((t)=>(

// <div key={t.id} className="train-item">

// <span>{t.name} Seats:{t.seats}</span>

// <button onClick={()=>navigate("/passenger")}>
// Book
// </button>

// </div>

// ))}

// </div>

// )}

// </div>

// );

// }

// export default SearchTrain;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SearchTrain(){

const navigate = useNavigate();

const [source,setSource] = useState("");
const [dest,setDest] = useState("");
const [date,setDate] = useState("");
const [trainClass,setTrainClass] = useState("");
const [quota,setQuota] = useState("");

const [results,setResults] = useState([]);

const searchTrain = async () => {

try{

const response = await axios.get(
`http://localhost:8080/api/trains?source=${source}&destination=${dest}`
);

setResults(response.data);

}catch(error){

console.error("Error fetching trains",error);

}

};

return(

<div className="container">

<h2>Search Train</h2>

<input
placeholder="Source"
value={source}
onChange={(e)=>setSource(e.target.value)}
/>

<input
placeholder="Destination"
value={dest}
onChange={(e)=>setDest(e.target.value)}
/>

<input
type="date"
value={date}
onChange={(e)=>setDate(e.target.value)}
/>

<select
value={trainClass}
onChange={(e)=>setTrainClass(e.target.value)}
>
<option value="">Select Class</option>
<option>AC</option>
<option>Sleeper</option>
</select>

<select
value={quota}
onChange={(e)=>setQuota(e.target.value)}
>
<option value="">Select Quota</option>
<option>General</option>
<option>Tatkal</option>
</select>

<button onClick={searchTrain}>
Search
</button>

{/* SHOW TRAINS ONLY AFTER SEARCH */}

{results.length > 0 && (

<div className="train-list">

{results.map((t)=>(

<div key={t.id} className="train-item">

<span>{t.name} Seats:{t.seats}</span>

<button onClick={()=>navigate("/passenger")}>
Book
</button>

</div>

))}

</div>

)}

</div>

);

}

export default SearchTrain;