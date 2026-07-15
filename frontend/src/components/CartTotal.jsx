// import React, { useContext } from 'react'
// import { ShopContext } from '../context/ShopContext'
// import Title from './Title';

// const CartTotal = () => {

//     const {currency,delivery_fee,getCartAmount} = useContext(ShopContext);

//   return (
//     <div className='w-full'>
//       <div className='text-2xl'>
//         <Title text1={'CART'} text2={'TOTALS'} />
//       </div>

//       <div className='flex flex-col gap-2 mt-2 text-sm'>
//             <div className='flex justify-between'>
//                 <p>Subtotal</p>
//                 <p>{currency} {getCartAmount()}.00</p>
//             </div>
//             <hr />
//             <div className='flex justify-between'>
//                 <p>Shipping Fee</p>
//                 <p>{currency} {delivery_fee}.00</p>
//             </div>
//             <hr />
//             <div className='flex justify-between'>
//                 <b>Total</b>
//                 <b>{currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}.00</b>
//             </div>
//       </div>
//     </div>
//   )
// }

// export default CartTotal

import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';

const CartTotal = () => {

    const {currency,delivery_fee,getCartAmount} = useContext(ShopContext);

  return (
    <div className='w-full bg-[#fdf8f5] border border-[#e8ddd4] rounded-2xl p-6'>
      <div className='text-2xl mb-4'>
        <Title text1={'CART'} text2={'TOTALS'} />
      </div>

      <div className='flex flex-col gap-4 text-sm text-[#5c554d]'>

            <div className='flex justify-between items-center'>
                <p>Subtotal</p>
                <p className='text-[#2b2622]'>{currency} {getCartAmount()}.00</p>
            </div>

            <div className='h-px bg-[#e8ddd4]'></div>

            <div className='flex justify-between items-center'>
                <p>Shipping fee</p>
                <p className='text-[#2b2622]'>{currency} {delivery_fee}.00</p>
            </div>

            <div className='h-px bg-[#e8ddd4]'></div>

            <div className='flex justify-between items-center pt-1'>
                <b className='text-base text-[#2b2622] font-medium'>Total</b>
                <b className='text-lg text-[#2b2622] font-semibold'>{currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}.00</b>
            </div>

      </div>
    </div>
  )
}

export default CartTotal