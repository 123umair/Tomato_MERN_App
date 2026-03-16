import React from 'react'
import Header from '../../Components/Header/Header'
import ExploreMenu from '../../Components/ExploreMenu/ExploreMenu'
import {useState} from 'react'
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay'
import AppDownload from '../../Components/AppDownload/AppDownload'
const Home = () => {
  const [category , setCategory] = useState('All')
  return (
    <div>
        <Header></Header>
        <ExploreMenu category = {category} setCategory={setCategory} ></ExploreMenu>
        <FoodDisplay  category={category} setCategory={setCategory} ></FoodDisplay>
        <AppDownload></AppDownload>
    </div>
  )
}

export default Home