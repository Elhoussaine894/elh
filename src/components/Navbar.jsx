
import { NavLink } from "react-router"
import { useState } from 'react'
import '../styles/Navbar.css'

function Navbar (){
    return (
        <nav className = "navbar">
            <p>Our Blooms</p>
            <div className = "nav_items">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to ="/menu">Menu</NavLink>
            </div>
        </nav>
    )
}

export default Navbar