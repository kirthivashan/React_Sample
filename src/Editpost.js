import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Editpost = ({ posts, setPosts }) => {

  const { id } = useParams();

  const [title, settitle] = useState("")
  const [description, setdescription] = useState("")

  const post = posts.find(p => p.id === Number(id));


  console.log(id);
  console.log(post)

  useEffect(() => {
    if (post) {

      settitle(post.title || "")
      setdescription(post.description || "")
    }
  }, [post])



  const naviagate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!post) return;

    const updatepost = {
      id: post.id,
      title,
      description
    }

    const updatedpost = posts.map(p => p.id === post.id ? updatepost : p)
    setPosts(updatedpost)

    naviagate("/")

  }
  if (!post) {
    return <h2>Post not found or data not loaded</h2>;
  }

  return (

    <div className="a">

      <form onSubmit={handleSubmit}>

        <input
          type='text'
          value={title}
          onChange={(e) => settitle(e.target.value)}
        />

        <input
          type='text'
          value={description}
          onChange={(e) => setdescription(e.target.value)}
        />

        <button
          type='update'
        >Update</button>

      </form>





    </div>
  )
}

export default Editpost