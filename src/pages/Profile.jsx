function Profile(){

const user = JSON.parse(localStorage.getItem("user"));

return(

<div className="container">

<h2>User Profile</h2>

<p>Name: {user.name}</p>
<p>Email: {user.email}</p>

</div>

)

}

export default Profile;
