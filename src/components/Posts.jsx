import { useEffect, useState } from "react";

function Post() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        fetch("https://dummyjson.com/posts").then(res => res.json()).then(data => {
            setPosts(data.posts);
        })
    },[])

    return(
        <div>
            <h1>Post</h1>
            <p>Total Post:{posts.length}</p>
            <ul>{posts.map(post =>(
                <li><span>{post.title}</span></li>
            ))}</ul>
        </div>
    )
}

export default Post 