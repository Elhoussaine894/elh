
import { NavLink } from "react-router"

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
            <NavLink to="/signup">SignUp</NavLink>
            <NavLink to="/login">LogIn</NavLink>
            </div>
        </nav>
    )
}

export default Navbar