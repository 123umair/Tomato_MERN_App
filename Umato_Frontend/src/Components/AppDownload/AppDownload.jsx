import React from 'react'
import { assets } from '../../assets/assets'

const AppDownload = () => {
    return (
        <div className='app-download mx-auto my-auto mt-[100px] text-[max(3vw,20px)] text-center font-medium' id='app-download'>
            <p>For Better Experience Download <br /> Tomato App </p>
            <div className='app-download-platforms flex justify-center gap-[max(2vw,10px)] mt-10' >
                <img src={assets.play_store} alt="" className='w-[max(38vw,120px)] max-w-[180px] transition duration-500 cursor-pointer hover:scale-[1.05]' />
                <img src={assets.app_store} alt=""className='w-[max(38vw,120px)] max-w-[180px] transition duration-500  cursor-pointer hover:scale-[1.05]' />
            </div>

        </div>
    )
}

export default AppDownload