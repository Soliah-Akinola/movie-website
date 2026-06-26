import { Route } from 'react-router-dom'
import './Css/App.css'
import Home from './Pages/Home'
import { Routes } from 'react-router-dom'
import Favorites from './Pages/Favorites'
import { MovieProvider } from './contexts/MovieContext'
import NavBar from './Components/Navbar'



function App() {
  
  return (
  <MovieProvider>
    <NavBar />
    <main className='main-content'>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/favorites' element={<Favorites />} />
    </Routes>
    </main>
   </MovieProvider>
     
  );
}

export default App
