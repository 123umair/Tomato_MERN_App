import React from 'react'
import './Header.css'
const Header = () => {
  return (
 
        <div className="header h-[34vw] my-[30px] mx-auto bg-no-repeat bg-contain relative "
                 style={{ backgroundImage: "url('/header_img.png')" }}>

       <div className='header-contents absolute flex flex-col items-start gap-[1.5vw] max-w-[65%] bottom-[10%] left-[6vw]
       
       'style={{ animation: "fadeIn 3s" }}>
         <h2 className='text-[max(4.5vw,22px)] font-medium text-white'>Order your favourite food here</h2>
        <p className='text-white text-[1vw] hidden md:block'> Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dinning experience. one delicious meal at a time.</p>
    
      <button className="
  border-none 
  bg-white 
  text-[#747474] 
  font-medium 
  rounded-[50px] 
  text-[max(1vw,13px)]
 md:py-[1vw] 
 md:px-[2.3vw]
 py-[2vw]
 px-[4vw]

">View Menu</button>
    </div>
       </div>
   
    
    
  )
}

export default Header