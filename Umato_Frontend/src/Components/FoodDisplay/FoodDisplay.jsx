import React from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../Context/StoreContext'
import {useContext} from 'react'
import FoodItem from '../FoodItem/FoodItem'
const FoodDisplay = ({category , setCategory}) => {
    const { food_list } = useContext(StoreContext)
  return (
    <div className='food-display mt-8' id='food-display'>
        <h2 className="font-semibold text-[max(2vw,24px)]"
>Top dishes near you</h2>
        <div className='food-display-list  grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] mt-[30px] gap-7' >
            {food_list.map((item,index)=>{  
             
                    if(category === 'All' || category === item.category)
                    {
                        
                     return <FoodItem key={index} id={item._id} name={item.name} price={item.price} description = {item.description} image = {item.image} />

                    }
            })}

        </div>


    </div>
  )
}

export default FoodDisplay