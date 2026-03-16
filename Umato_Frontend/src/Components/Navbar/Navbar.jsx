import React from 'react'
import { assets } from '../../assets/assets'
import {useState,useContext} from 'react'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'

function Navbar({setShowLogin}) {
  const [menu, setMenue] = useState("home")
  const {getTotalCartAmount} = useContext(StoreContext)
  return (
    <div className='flex justify-between  pt-5 pb-5 items-center'>
       <Link to='/'>  <img src={assets.logo} className=' logo lg:w-[140px] w-[120px]' alt="" /> </Link>
        <ul className='navbar-menu hidden md:flex list-none gap-4  text-[16px] lg:gap-5 text-[#49557e] lg:text-[17px] cursor-pointer'> 
            <Link to='/'  onClick={()=>{setMenue("home")}} className={menu === "home" ? "active border-b border-0.5 border-solid border-[#49557e] pb-0.5  " :""}>home</Link  >
            <a href='#explore-menu'  onClick={()=>{setMenue("menu")}} className={menu === "menu" ? "active border-b border-0.5 border-solid border-[#49557e] pb-0.5  " :""}>menu</a>
            <a href='#app-download'  onClick={()=>{setMenue("mobile-app")}} className={menu === "mobile-app" ? "active border-b border-0.5 border-solid border-[#49557e] pb-0.5  " :""}>mobile-app</a>
            <a href='#footer'  onClick={()=>{setMenue("contact us")}} className={menu === "contact us" ? "active border-b border-0.5 border-solid border-[#49557e] pb-0.5  " :""}>contact us</a>
        </ul>
        <div className='navbar-right flex justify-between gap-5 lg:gap-10 items-center  '>
            <img src={assets.search_icon} alt="" className='navbar-right-img md:w-[22px] w-5 ' />
            <div className=' relative'>
              <Link to="/cart"> 
              <img src={assets.basket_icon} alt=""  className='w-5 md:w-[22px]'/>
              </Link>
               {getTotalCartAmount() === 0 ?  <></> :  <div className='dot absolute  -top-2 -right-2 rounded-full min-h-2.5 min-w-2.5  bg-[#ff6347]'></div>} 
                  

                
            </div>
            <button
            onClick={()=>{setShowLogin(true)}}
            className='bg-transparent  text-[#49557e] border border-solid border-[#ff6347] lg:pt-2.5 lg:pb-2.5 lg:pl-10.5 lg:pr-10.5 pt-[7px] pb-[7px] pr-5 pl-5 rounded-full text-[15px] cursor-pointer hover:bg-[#fff4f2] transition duration-300'
            >sign in</button>
        </div>
    </div>
  )
}

export default Navbar