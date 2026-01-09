import {} from 'react'
import Navbar from './Components/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'

function App() {
  return (
    <div className=''>
      <Navbar/>

      <Routes>
        <Route index path='/' element={<Home/>}/>
      </Routes>
    </div>
  )
}

export default App