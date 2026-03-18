import React, { useState } from 'react'
import './addpost.css'
const Addpost = ({posts,setPosts}) => {

    const [title,settitle] = useState("")
    const[description,setdescription] = useState("")

    const handlesubmit = (e)=>{
        e.preventDefault();
    

    const newid = posts.length > 0 ? posts[posts.length - 1].id +1 : 1

    const newpost  = {
        id:newid,title,description
    }
    
    setPosts([...posts,newpost])

    settitle("")
    setdescription("")
}

  return (
    <div>
        <div className="a">
        <form className='addp' onSubmit={handlesubmit}>
            
            <h2 className='ip2'>ADD POST</h2>

            <label typeof='text' className='ip1'>Title</label>
            <input type = "text" placeholder='Enter the title'
            className='ip'
            value={title}
            onChange={(e)=>settitle(e.target.value)}
            ></input>
            <label typeof='text' className='ip1'>Description</label>
            <textarea typeof='text' placeholder='Enter the description'
            className='ip'
            value={description}
            onChange={(e)=>setdescription(e.target.value)}
            ></textarea>
            <br></br>
            <button type='submit' className='btn'>Add</button>

        </form>
        </div>

    </div>
  )
}

export default Addpost