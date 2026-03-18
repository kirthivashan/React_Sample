import React from 'react'
import './content.css'
import { Link } from 'react-router-dom'
const Content = ({ posts, setPosts }) => {

    const handlDelete = (id) => {
        const dlt = posts.filter(p => p.id !== id)
        setPosts(dlt)
    }

    return (
        <div className='content'>
            {
                posts.map((post) => (
                    <div key={post.id} className='post'>
                        <h2>{post.title}</h2>
                        <p>{post.description}</p>
                        <Link to={`/edit/${post.id}`}>Edit</Link>
                        &nbsp;
                        <button
                            onClick={() => { handlDelete(post.id) }}
                        >Delete</button>
                    </div>
                ))
            }
        </div>
    )
}

export default Content