import React,{useState,useEffect} from "react";
import axios from "axios";

function FakePostList(){

 const [posts,setPosts]=useState([]);
 const [filter,setFilter]=useState("");

 const loadPosts=()=>{

  axios.get("https://dummyjson.com/posts")
  .then(res=>setPosts(res.data.posts));

 };

 useEffect(()=>{
  loadPosts();
 },[]);

 const filteredPosts = posts.filter(p =>
  filter ? p.userId === Number(filter) : true
 );

 return(

  <div className="container">

   <div className="card-box">

    <h2>Fake API Posts</h2>

    <button className="btn" onClick={loadPosts}>
     Refresh
    </button>

    <br/><br/>

    <select onChange={(e)=>setFilter(e.target.value)}>

     <option value="">All Users</option>
     <option value="1">User 1</option>
     <option value="2">User 2</option>

    </select>

    {filteredPosts.map(post=>(

     <div className="post-card" key={post.id}>

      <div className="post-title">
       {post.title}
      </div>

      <div>
       {post.body}
      </div>

     </div>

    ))}

   </div>

  </div>

 );

}

export default FakePostList;