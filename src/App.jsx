import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Home from './components/Home'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Favorites from './components/Favorites'
import NavBar from './components/NavBar'
import { MovieProvider } from './context/MovieContext'
import WatchlistMovie from './components/WatchlistMovie'
import { Provider } from 'react-redux'
import { store } from './context/store'

function App() {
  const [count, setCount] = useState(0)
  const movieNumber = 1
  return (
    <MovieProvider>
      <Provider store={store}>
        <NavBar />
        <main className='main-content'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/favorites' element={<Favorites />} />
            <Route path='/watchlist' element={<WatchlistMovie />} />
          </Routes>
        </main>
      </Provider>
    </MovieProvider>
  )
}
/*    
    {movieNumber === 1 &&  (<MovieCard movie={{ title: 'Fall', release_date: "2027", summary: "movie about fall" }} />) }

    {movieNumber === 1 ? 
      (<MovieCard movie={{ title: 'Fall', release_date: "2027", summary: "movie about fall" }} />) 
      : (<MovieCard movie={{ title: 'Inside man', release_date: "2017", summary: "movie about bank heist" }} />)}
*/

/*function Text(props) {
  return (
    <p>Hallo World {props.name}</p>
    

  )
}*/

export default App
