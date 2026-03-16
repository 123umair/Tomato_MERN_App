import { createContext, useState, useEffect } from 'react'
import { food_list } from '../assets/assets'
export const StoreContext = createContext(null)

const StoreContextProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState({})

    const addToCart = (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }))
        }
        else {
            setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }))
        }
    }

    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }))
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemsInfo = food_list.find((product) => product._id == item);  // one question because i think that itemsInfo will give the return jsut the id and a key then how it will use this key to access its price

                console.log('hi', itemsInfo)
                totalAmount += itemsInfo.price * cartItems[item]
            }
        }

        return totalAmount
    }
    useEffect(() => {

        console.log(cartItems)
    }, [cartItems])


    const contextValue = {
        food_list,
        addToCart,
        cartItems,
        setCartItems,
        removeFromCart,
        getTotalCartAmount
    }
    return (
        <StoreContext.Provider value={contextValue}>
            {children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider