import React from 'react'
import { assets } from '../../assets/assets'
import {useState} from 'react'
const LoginPopup = ({ setShowLogin   }) => {
    const [currState, setCurrState] = useState("Sign Up")
  return (
    <div className='login-popup absolute z-1 w-full h-full bg-[#00000090] grid'>
        <form action="" className='login-popup-container self-center mx-auto w-[max(23vw,330px)] text-[#808080] bg-white flex flex-col 
        gap-[25px] px-[30px] py-[25px] rounded-sm text-[14px]'style={{ animation: "fadeIn 3s" }}>
            <div className='login-popup-title flex  justify-between items-center text-black '>
                <h2 className='font-semibold text-[16px]'>{currState}</h2>
                <img  onClick={()=>{setShowLogin(false)}} src={assets.cross_icon} alt="" className='w-4 cursor-pointer'/>
            </div>
            <div className='login-popup-inputs flex  flex-col  gap-5'>
                {currState==="Login" ? <></> : 
                <input type="text" placeholder='Your name' required className='outline-none border border-solid border-[#c9c9c9] p-2.5 rounded-sm '/>}
                <input type="email" placeholder='Your email' required className='outline-none border border-solid border-[#c9c9c9] p-2.5 rounded-sm '/>
                <input type="password" placeholder='Password' required className='outline-none border border-solid border-[#c9c9c9] p-2.5 rounded-sm '/>
            </div>
        <button className='login-popup-contianer border-none p-2.5 rounded-sm text-white bg-[#ff6347] cursor-pointer text-[15px]'>
            {currState ===  'Sign Up' ? 'Create account' : 'Login'}   </button>
            <div className='login-popup-condition flex  items-start gap-2 -mt-[15px]'>
                <input type="checkbox" className='mt-[5px]' required/>
                
                <p>By continuing, i agree to the terms of use & privacy policy.</p>
                 </div>
                {currState === 'Login  ' ?  <p>Create a new acount? <span onClick={()=>{setCurrState('Sign Up')}}>
                Click here</span></p> 
                :<p>Already have an acount? <span className='cursor-pointer text-[#ff6347] font-medium' onClick={()=>{setCurrState('Login')}}>Login here</span></p> }
                   

      
        </form>




    </div>
  )
}

export default LoginPopup