// import React from 'react'
// import { assets } from '../assets/assets'

// const Footer = () => {
//   return (
//     <div>
//       <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

//         <div>
//             <img src={assets.logo} className='mb-5 w-32' alt="" />
//             <p className='w-full md:w-2/3 text-gray-600'>
//             Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
//             </p>
//         </div>

//         <div>
//             <p className='text-xl font-medium mb-5'>COMPANY</p>
//             <ul className='flex flex-col gap-1 text-gray-600'>
//                 <li>Home</li>
//                 <li>About us</li>
//                 <li>Delivery</li>
//                 <li>Privacy policy</li>
//             </ul>
//         </div>

//         <div>
//             <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
//             <ul className='flex flex-col gap-1 text-gray-600'>
//                 <li>+1-212-456-7890</li>
//                 <li>contact@foreveryou.com</li>
//             </ul>
//         </div>

//       </div>

//         <div>
//             <hr />
//             <p className='py-5 text-sm text-center'>Copyright 2024@ forever.com - All Right Reserved.</p>
//         </div>

//     </div>
//   )
// }

// export default Footer

import React from 'react'
import { assets } from '../assets/assets'
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="mt-24 pt-16">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo Section */}

          <div>

            <img
              src={assets.logo}
              alt="Forever"
              className="w-36 mb-6"
            />

            <p className="text-gray-600 leading-8">
              Discover premium fashion that blends elegance,
              comfort and timeless style. Our collections are
              thoughtfully curated to help you express your
              personality with confidence.
            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:bg-gray-800 hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:bg-gray-800 hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:bg-gray-800 hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:bg-gray-800 hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <FaLinkedinIn />
              </a>

            </div>

          </div>

          {/* Company */}

          <div>

            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Company
            </h2>

            <ul className="space-y-4 text-gray-600">

              <li className="hover:text-gray-800 cursor-pointer transition">
                Home
              </li>

              <li className="hover:text-gray-800 cursor-pointer transition">
                Shop
              </li>

              <li className="hover:text-gray-800 cursor-pointer transition">
                About Us
              </li>

              <li className="hover:text-gray-800 cursor-pointer transition">
                Contact
              </li>

              <li className="hover:text-gray-800 cursor-pointer transition">
                Privacy Policy
              </li>

            </ul>

          </div>

          {/* Customer Care */}

          <div>

            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Customer Care
            </h2>

            <ul className="space-y-4 text-gray-600">

              <li className="hover:text-gray-800 cursor-pointer transition">
                My Account
              </li>

              <li className="hover:text-gray-800 cursor-pointer transition">
                Orders
              </li>

              <li className="hover:text-gray-800 cursor-pointer transition">
                Wishlist
              </li>

              <li className="hover:text-gray-800 cursor-pointer transition">
                Returns
              </li>

              <li className="hover:text-gray-800 cursor-pointer transition">
                FAQs
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Contact
            </h2>

            <div className="space-y-4 text-gray-600">

              <p>
                <span className="text-rose-500">📍</span> Bangalore,
                Karnataka, India
              </p>

              <p>
                <span className="text-rose-500">📞</span> +91 98765
                43210
              </p>

              <p>
                <span className="text-rose-500">✉</span>{' '}
                support@foreveryou.com
              </p>

              <p>
                <span className="text-rose-500">🕒</span> Mon - Sat :
                9 AM - 8 PM
              </p>

            </div>

            

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-rose-200">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500 text-sm">
            © 2026 Forever You. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0 text-sm text-gray-500">

            <p className="hover:text-rose-500 cursor-pointer transition">
              Terms
            </p>

            <p className="hover:text-rose-500 cursor-pointer transition">
              Privacy
            </p>

            <p className="hover:text-rose-500 cursor-pointer transition">
              Cookies
            </p>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer