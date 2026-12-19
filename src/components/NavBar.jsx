import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className='navbar'>
        <div className='nav-brand'>
            <Link to="/" aria-label="MovieCore home">
                <svg className="brand-mark" viewBox="0 0 44 44" aria-hidden="true">
                    <defs>
                        <linearGradient id="moviecore-gradient" x1="5" y1="4" x2="39" y2="40" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#d8a5ff" />
                            <stop offset="1" stopColor="#8b45e8" />
                        </linearGradient>
                    </defs>
                    <rect x="2" y="2" width="40" height="40" rx="13" fill="url(#moviecore-gradient)" />
                    <rect x="3" y="3" width="38" height="38" rx="12" fill="none" stroke="#fff" strokeOpacity=".2" />
                    <text
                        x="22"
                        y="30"
                        textAnchor="middle"
                        fontFamily="Arial, sans-serif"
                        fontSize="17"
                        fontWeight="800"
                        letterSpacing="-1.5"
                        fill="#fff"
                    >
                        MC
                    </text>
                </svg>
                <span className="brand-wordmark"><span>Movie</span>Core</span>
            </Link>
        </div>
        <div className='nav-links'>
            <Link to="/">
                <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m3.5 10 8.5-7 8.5 7v10a1 1 0 0 1-1 1h-5.5v-6h-4v6H4.5a1 1 0 0 1-1-1V10Z" />
                </svg>
                <span>Home</span>
            </Link>
            <Link to="/favorites">
                <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.8 8.8c0 5-8.8 10.1-8.8 10.1S3.2 13.8 3.2 8.8a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z" />
                </svg>
                <span>Favorites</span>
            </Link>
            <Link to="/watchlist">
                <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 5.5h14v14l-7-4-7 4v-14Z" />
                    <path d="M8.5 9h7M8.5 12h7" />
                </svg>
                <span>Watchlist</span>
            </Link>
        </div>
    </nav>
  )
}

export default NavBar