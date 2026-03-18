import React from 'react'
import './header.css'
import { Link } from 'react-router-dom'

const Header = ({ search, setsearch, theme, settheme }) => {
    return (
        <header className='head'>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/add">Add</Link></li>
                    <li>Contact</li>
                </ul>
            </nav>

            <input type='text' placeholder='Search for post' className='search'
                value={search}
                onChange={(e) => setsearch(e.target.value)}
            ></input>

            <button onClick={settheme}>
                {theme === "light" ? "🌙 Dark" : "☀ Light"}
            </button>
        </header>
    )
}

export default Header