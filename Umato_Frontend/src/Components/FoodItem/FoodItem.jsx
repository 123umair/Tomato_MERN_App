import React from 'react'
import { useState,useContext } from 'react'
import { StoreContext } from '../../Context/StoreContext'
import { assets } from '../../assets/assets'
const FoodItem = ({id, name, price, description,image}) => {
  
    const {addToCart,removeFromCart, cartItems} = useContext(StoreContext)

    
  return (
    <div className='food-item w-full mx-auto rounded-[15px]  shadow-[#00000015] shadow-lg   'style={ {animation: "fadeIn 3s"} }>
        <div className='food-item-image-container relative'>
            <img  className='food-item-image w-full rounded-t-2xl ' src={image} alt=""  />
            { !cartItems[id]
            ? <img src={assets.add_icon_white} alt="" onClick={()=>{addToCart(id)}}
            className='add absolute w-[35px] bottom-[15px] right-[15px] cursor-pointer rounded-full'/> 
            :
            <div className='foot-item-counter absolute bottom-[15px] right-[15px] flex items-center gap-2.5 p-1.5 rounded-full bg-white  '>
                <img src={assets.remove_icon_red} alt="" onClick={()=>{(removeFromCart(id))}}
                className='w-[30px]'/>
                   <p>{cartItems[id]}</p>
                <img  className='w-[30px]' src={assets.add_icon_green} alt="" onClick={()=>{addToCart(id)}} />

            </div>   
        }
        
         </div>
        <div className='food-item-info p-5'>
            <div className='food-item-name-rating flex items-center justify-between mb-2.5'>
                <p className='font-medium  text-[20px]'>{name}</p>
                <img src={assets.rating_starts}  alt=""  className='w-[70px]'/>
            </div>
            <p className='food-item-description text-[12px] text-[#676767]'  >
                {description}
            </p>
            <p className='food-item-price text-[#ff6347] mt-2.5 mb-2.5 font-medium text-[22px]
            
            '>${price} </p>
        </div>


    </div>
  )
}

export default FoodItem