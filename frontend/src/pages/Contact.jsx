import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.aboutimg} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>

          <p className='text-gray-500'>
            No. 24, Sampige Road <br />
            Malleshwaram, Bengaluru, Karnataka 560003
          </p>

          <p className='text-gray-500'>
            Tel: 080-4151822 <br />
            Email: sheshopshr@gmail.com
          </p>

          <p className='font-semibold text-xl text-gray-600'>Careers at SheShops</p>

          <p className='text-gray-500'>
            Join our passionate team and help redefine women's fashion with style, innovation, and creativity.
          </p>

          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>
            Explore Careers
          </button>
        </div>
      </div>

      <NewsletterBox />
    </div>
  )
}

export default Contact
