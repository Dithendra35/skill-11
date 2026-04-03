import React from "react";
import { Link, Outlet } from "react-router-dom";

function Dashboard(){

 return(

  <div className="container">

   <div className="card-box">

    <h2 className="title">News Portal Dashboard</h2>

    <Link to="/local">
     <button className="btn">Local Users</button>
    </Link>

    <Link to="/users">
     <button className="btn">Users API</button>
    </Link>

    <Link to="/posts">
     <button className="btn">Fake API Posts</button>
    </Link>

    <div className="info">
     👉 Please select an option above to view data
    </div>

    {/* Data will appear here */}
    <Outlet/>

   </div>

  </div>

 );

}

export default Dashboard;