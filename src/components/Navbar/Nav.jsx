import React from 'react'
import { NavLink } from 'react-router'

const Nav = ({className = ''}) => {
    return (
        <div className={`flex gap-6 md:gap-9 flex-col md:flex-row ${className}`}>
            <NavLink to="/" className={({ isActive }) => `font-lora font-bold text-lg transition hover:transition-colors hover:text-primary ${isActive ? 'text-white md:text-primary' : ''}`} exact>
                Home
            </NavLink>
            <a href="#" className="font-lora font-bold text-lg transition hover:transition-colors hover:text-primary" onClick={(e) => e.preventDefault()}>About</a>
            <NavLink to="/destination" className={({ isActive }) => `font-lora font-bold text-lg transition hover:transition-colors hover:text-primary ${isActive ? 'text-white md:text-primary' : ''}`}>
                Destination
            </NavLink>
            <a href="#" className="font-lora font-bold text-lg transition hover:transition-colors hover:text-primary" onClick={(e) => e.preventDefault()}>Blogs</a>
            <a href="#" className="font-lora font-bold text-lg transition hover:transition-colors hover:text-primary" onClick={(e) => e.preventDefault()}>Contact</a>
            <NavLink to="/exclusive" className={({ isActive }) => `font-lora font-bold text-lg transition hover:transition-colors hover:text-primary ${isActive ? 'text-white md:text-primary' : ''}`} >
                Exclusive
            </NavLink>
        </div>
    )
}

export default Nav
