import React from 'react'
import { StoreContext } from '../../Context/StoreContext'
import { useContext } from 'react'

const PlaceOrder = () => {

  const { getTotalCartAmount } = useContext(StoreContext)
  return (
    <div>
      <form className='place-order flex items-start justify-between gap-[50px] mt-25 '>
        <div className='place-order-left w-full max-w-[max(30%,580px)]'>
          <p className='title text-[30px] font-semibold mb-[50px]'>Delivery Information</p>
          <div className='multi-fields  flex gap-2.5'>
            <input className='mb-[15px] w-full p-2.5 border border-solid border-[#c5c5c5] outline-[#ff6347]' type="text" placeholder='First name' />
            <input className='mb-[15px] w-full p-2.5 border border-solid border-[#c5c5c5] outline-[#ff6347]' type="text" placeholder='Last name' />
          </div>
          <input className='mb-[15px] w-full p-2.5 border border-solid border-[#c5c5c5] outline-[#ff6347]' type="email" placeholder='Email address' />
          <input className='mb-[15px] w-full p-2.5 border border-solid border-[#c5c5c5] outline-[#ff6347]' type="text" placeholder='Street' />
          <div className='multi-fields flex gap-2.5'>
            <input className='mb-[15px] w-full p-2.5 border border-solid border-[#c5c5c5] outline-[#ff6347]' type="text" placeholder='City' />
            <input className='mb-[15px] w-full p-2.5 border border-solid border-[#c5c5c5] outline-[#ff6347] ' type="text" placeholder='State' />
          </div>
          <div className='multi-fields flex gap-2.5'>
            <input className='mb-[15px] w-full p-2.5 border border-solid border-[#c5c5c5] outline-[#ff6347]' type="text" placeholder='Zip code' />
            <input className='mb-[15px] w-full p-2.5 border border-solid border-[#c5c5c5] outline-[#ff6347]' type="text" placeholder='Country' />
          </div>
          <input type="text" placeholder='Phone' className='mb-[15px] w-full p-2.5 border border-solid border-[#c5c5c5] outline-[#ff6347]' />
        </div>

        <div className='place-order-right w-full max-w-[max(40%,500px)]'>
          <div className='cart-total flex-1 flex  flex-col gap-5'>
            <h2 className='font-medium text-[16px]'>Cart Totals</h2>
            <div>

              <div className="cart-total-details flex justify-between text-[#555]">
                <p>Subtotal</p>
                <p>${getTotalCartAmount()}</p>
              </div>
              <hr className='mx-0 my-5 ' />
              <div className='cart-total-details flex justify-between text-[#555]'>
                <p>Delivery Free</p>
                <p>{getTotalCartAmount() === 0 ? 0 : 2}</p>
              </div>
              <hr className='mx-0 my-5' />
              <div className='flex justify-between text-[#555] bg-black'>
                <p> Total </p>
                <p></p>
              </div>
              <button className='border-none text-white bg-[#ff6347] w-[max(15vw,200px)] px-0 py-3 cursor-pointer rounded-sm mt-7.5'>PROCEED TO PAYMENT</button>
            </div>

          </div>
        </div>
      </form>
    </div>
  )
}

export default PlaceOrder