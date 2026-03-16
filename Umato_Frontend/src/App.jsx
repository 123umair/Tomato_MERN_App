import { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import {Home,PlaceOrder,Cart} from './index'
import { Routes,Route } from 'react-router-dom'
import Footer from './Components/Footer/Footer'
import LoginPopup from './Components/LoginPopup/LoginPopup'
import './App.css'

function App() {

 const [showLogin, setShowLogin] = useState(false)

  return (
    <>
  {showLogin ? <LoginPopup setShowLogin={setShowLogin}  /> : <></>}
    <div className='w-[80%] mx-auto'>
  <Navbar setShowLogin={setShowLogin}></Navbar>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/cart' element={<Cart/>} />
      <Route path='/order' element={<PlaceOrder/>} />
    </Routes>
    </div>
<Footer></Footer>
  </>
  )
}

export default App
