// import React from 'react'
// import { useNavigate } from 'react-router-dom'

// const Payment = () => {
//     const navigate=useNavigate();
//   return (
//     <div className="container">
//       <h2>Payment</h2>
//         <button onClick={()=>navigate("/confirm")}>
//         Pay Now
//         </button>
//     </div>
//   )
// }

// export default Payment

import { useNavigate } from "react-router-dom";

function Payment(){

const navigate = useNavigate();

return(

<div className="container">

<h2>Payment</h2>

<select>

<option>Debit Card</option>
<option>Credit Card</option>
<option>UPI</option>

</select>

<button onClick={()=>navigate("/confirm")}>
Pay Now
</button>

</div>

)

}

export default Payment;