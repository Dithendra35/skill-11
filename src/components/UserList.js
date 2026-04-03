import React,{useState,useEffect} from "react";

function UserList(){

 const [users,setUsers]=useState([]);

 useEffect(()=>{

  fetch("https://jsonplaceholder.typicode.com/users")
  .then(res=>res.json())
  .then(data=>setUsers(data));

 },[]);

 return(

  <div className="container">

   <div className="card-box">

    <h2>API Users</h2>

    {users.map(user=>(

     <div className="data-card" key={user.id}>

      <p>
       <span className="label">Name:</span> {user.name}
      </p>

      <p>
       <span className="label">Email:</span> {user.email}
      </p>

      <p>
       <span className="label">Phone:</span> {user.phone}
      </p>

     </div>

    ))}

   </div>

  </div>

 );

}

export default UserList;