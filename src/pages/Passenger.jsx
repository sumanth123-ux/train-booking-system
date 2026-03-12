// import React from 'react'
// import { useNavigate } from 'react-router-dom'
// const Passenger = () => {
//     const navigate=useNavigate();
//   return (
//     <div className='container'>
//       <h2>Passenger Details</h2>
//         <input placeholder="Name"/>
//         <input placeholder="Age"/>
//         <select>
//         <option>Male</option>
//         <option>Female</option>
//         </select>
//         <button onClick={()=>navigate("/payment")}>
//         Continue
//         </button>
//     </div>
//   )
// }

// export default Passenger

import { useNavigate } from "react-router-dom";

function Passenger(){

const navigate = useNavigate();

return(

<div className="container">

<h2>Passenger Details</h2>

<input placeholder="Name"/>

<input placeholder="Age"/>

{/* <select>
<option>Male</option>
<option>Female</option>
</select>

<select>
<option>Lower</option>
<option>Middle</option>
<option>Upper</option>
</select> */}
<select defaultValue="">
<option value="" disabled>Select Gender</option>
<option value="Male">Male</option>
<option value="Female">Female</option>
</select>

<select defaultValue="">
<option value="" disabled>Select Berth Preference</option>
<option value="Lower">Lower</option>
<option value="Middle">Middle</option>
<option value="Upper">Upper</option>
</select>

<button onClick={()=>navigate("/payment")}>
Continue
</button>

</div>

)

}

export default Passenger;
