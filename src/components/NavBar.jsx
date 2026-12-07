import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className='navbar'>
        <div className='nav-brand'>
            <Link to="/">MovieCore</Link>
        </div>
        <div className='nav-links'>
            <Link to="/">Home</Link>
            <Link to="/favorites">Favorites</Link>
            <Link to="/watchlist">Watchlist</Link>
        </div>
    </nav>
  )
}

export default NavBar