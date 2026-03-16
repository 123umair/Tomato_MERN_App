import React from 'react'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer text-[#d9d9d9] bg-[#323232]
     flex flex-col items-center gap-5 px-[8vw] py-5 pt-20 w-full mt-25 ' id='footer' > 

        <div className='footer-content w-full flex flex-col gap-[35px] md:grid md:grid-cols-[2fr_1fr_1fr] md:gap-20'>

            <div className='footer-content-left flex flex-col items-start gap-5 mb-2'>
                <img src={assets.logo} alt="" />
                <p>Lorem ipsum dolor is simply dummy text of the printing and typesetting industry.Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
             </p>
                <div className='footer-social-icons flex w-10 mr-[15px] gap-4'>
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>

            </div>
            <div className='footer-content-center flex flex-col items-start gap-5 '>
                <h2 className='text-2xl font-bold text-white '>
                    COMPANY
                </h2>
                <ul >
                    <li className='mb-2'>Home</li>
                    <li className='mb-2'>About us</li>
                    <li className='mb-2'>Delivery</li>
                    <li className='mb-2'>Privacy Policy</li>
                </ul>
            </div>
        <div className='footer-content-right flex flex-col items-start gap-5 mb-2'>
          <h2 className='text-2xl font-bold text-white '>
                    GET IN TOUCH
                </h2>
                <ul>
                    <li className='mb-2'>0332-xxxoixx0</li>
                    <li className='mb-2'>contact@umato.com</li>
                </ul>
        </div>
        </div>
        <hr className='w-full h-0.5 mx-5 mt-5 bg-gray-400 border-none'/>
        <p className='footer-copyright text-center'>Copyright 2025 &Copyright: Tomato.com - All right Reserved.</p>
        

    </div>
  )
}

export default Footer