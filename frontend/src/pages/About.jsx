import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>SheShops was created with a vision to make women's fashion effortless, inspiring, and accessible. We believe every woman deserves clothing that reflects her personality, boosts her confidence, and fits seamlessly into her everyday life. Our collections are thoughtfully curated to bring together timeless elegance, modern trends, and exceptional comfort.</p>

          <p>From chic everyday wear and work essentials to statement pieces for special occasions, every item at SheShops is selected with quality, style, and versatility in mind. We focus on premium fabrics, flattering designs, and affordable fashion, ensuring every woman can build a wardrobe she loves without compromise.</p>

          <b className='text-gray-800'>Our Mission</b>

          <p>At SheShops, our mission is to empower women through fashion that inspires confidence and self-expression. We are committed to delivering a seamless shopping experience, offering carefully curated collections, reliable quality, and exceptional customer service. What makes us unique is our dedication to blending contemporary trends with timeless styles, helping every woman feel beautiful, confident, and authentically herself.</p>

        </div>
      </div>

      {/* <div className=' text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className=' text-gray-600'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className=' text-gray-600'>With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className=' text-gray-600'>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div> */}
      <div className="text-2xl py-10 text-center">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        <div className="bg-white border border-rose-100 rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
          <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-6">
            ✨
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Premium Quality
          </h3>
          <p className="text-gray-600 leading-7">
            Every piece is carefully selected for its quality, comfort, and timeless
            style to ensure you always receive the very best.
          </p>
        </div>

        <div className="bg-white border border-rose-100 rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
          <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-6">
            🛍️
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Effortless Shopping
          </h3>
          <p className="text-gray-600 leading-7">
            Enjoy a smooth and secure shopping experience with easy browsing, quick
            checkout, and fast delivery right to your doorstep.
          </p>
        </div>

        <div className="bg-white border border-rose-100 rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
          <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-6">
            💖
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Customer First
          </h3>
          <p className="text-gray-600 leading-7">
            Your satisfaction is at the heart of everything we do, with dedicated
            support and a commitment to making every shopping experience memorable.
          </p>
        </div>
      </div>
      <NewsletterBox />

    </div>
  )
}

export default About
