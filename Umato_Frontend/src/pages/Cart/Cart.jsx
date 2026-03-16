import React , {useContext} from 'react'
import { useNavigate} from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'
const Cart = () => {
  const {cartItems,food_list,removeFromCart,getTotalCartAmount} = useContext(StoreContext)
  const navigate = useNavigate()
  return (
    <div className='cart mt-[100px]'>
        <div className='cart-items'>
        <div className='cart-items-title grid grid-cols-6 gap-4 items-center text-[#808080] text-[max(1vw,12px)] '>
            <p>Items</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
        </div>
        <br />
        <hr  className='h-px bg-[#e2e2e2] border-none '/>
        {food_list.map((item,index)=>{
          if(cartItems[item._id]>0)
          {
            return (
              <div className='cart-items-item px-0 py-2.5 grid grid-cols-6 gap-4 items-center text-black text-[max(1vw,12px)]'>
                <img src={item.image}  className='w-12.5' alt="" />
                <p>{item.name}</p>
                
                <p>${item.price}</p>
                <p>${cartItems[item._id]}</p>
                <p>{item.price*cartItems[item._id]}</p>
                <p className='cursor-pointer' onClick={()=>{removeFromCart(item._id)}}>x</p>
              </div>
            )
          }

        })}
        </div>

<div className='cart-bottom mt-20 flex flex-col-reverse md:flex-row justify-between gap-[max(12vw,20px)]'>
  <div className='cart-total flex-1 flex  flex-col gap-5'>
    <h2 className='font-medium text-[16px]'>Cart Totals</h2>
    <div>

      <div className="cart-total-details flex justify-between text-[#555]">
        <p>Subtotal</p>
        <p>${getTotalCartAmount()}</p>
      </div>
      <hr  className='mx-0 my-5 '/>  
      <div className='cart-total-details flex justify-between text-[#555]'>
        <p>Delivery Free</p>
        <p>${getTotalCartAmount()===0?0:2}</p>
      </div>
      <hr className='mx-0 my-5' />
      <div className='cart-total-details flex justify-between '>
      <p> Total </p>
      <p>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</p>
      </div>
      <button onClick={()=>navigate('/order')} className='border-none text-white bg-[#ff6347] w-[max(15vw,200px)] px-0 py-3 cursor-pointer rounded-sm mt-2'>PROCEED TO CHECKOUT</button>
    </div>
  
  </div>
  <div className='cart-promocode flex-1 justify-start'>
      <div>
        <p className='text-[#555]'>If you have a promo code, Enter it here</p>
        <div className='cart-promocode-input mt-2.5 flex justify-between items-center bg-[#eaeaea] rounded-sm '>
          <input type="text" placeholder='promo code' className='bg-transparent border-none outline-none pl-2.5'/>
          <button className='w-[max(10vw,150px)] px-[5px] py-3 bg-black border-none text-white'>submit</button>
        </div>
      </div>
    </div>
        
</div>


    </div>
  )
}

export default Cart