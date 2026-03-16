import React from 'react'
import { menu_list } from '../../assets/assets'
import './ExploreMenu.css'

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='explore-menu flex gap-5 flex-col' id='explore-menu'>
       <h1 className='text-[#262626] text-[60px]'> Explore our menu</h1>
       <p className='explore-menu-text max-w-[60%]  md:max-w-full  md:tex-[14px] text-[#808080] '>Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and elevate your dinning experience, one delicious meal at a time.</p>
      <div className='explore-menu-list flex justify-between items-center gap-8 overflow-x-scroll mt-5 mb-5 ml-0 mr-0'>
         {menu_list.map((item,index)=>{
      
      return (
      <div key={index}   onClick={()=>setCategory(prev=>prev === item.menu_name ? 'All' : item.menu_name)}>

            <img src={item.menu_image}
             className={category === item.menu_name ? "active border-[#ff6347] border-solid border-4 p-2  w-[7.5vw] min-w-30 rounded-full transition duration-400"  :  "  "}
              />
            <p className='mt-2.5 text-[#747474] text-[max(1.4vw,16px)] cursor-pointer text-center'> {item.menu_name}</p>
        </div>
      )
       })}
      </div>
      <hr className='mt-2.5 mb-2.5 mr-0 ml-0 h-0.5  bg-[#e2e2e2]' />
        </div>
  )
}

export default ExploreMenu