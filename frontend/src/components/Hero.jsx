// import React from 'react'
// import { assets } from '../assets/assets'

// const Hero = () => {
//   return (
//     <div className='flex flex-col sm:flex-row border border-gray-400'>
//       {/* Hero Left Side */}
//       <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
//             <div className='text-[#414141]'>
//                 <div className='flex items-center gap-2'>
//                     <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
//                     <p className=' font-medium text-sm md:text-base'>OUR BESTSELLERS</p>
//                 </div>
//                 <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed'>Latest Arrivals</h1>
//                 <div className='flex items-center gap-2'>
//                     <p className='font-semibold text-sm md:text-base'>SHOP NOW</p>
//                     <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
//                 </div>
//             </div>
//       </div>
//       {/* Hero Right Side */}
//       <img className='w-full sm:w-1/2' src={assets.hero_img} alt="" />
//     </div>
//   )
// }

// export default Hero

//claude

// import React, { useState, useEffect } from 'react'
// import { assets } from '../assets/assets'

// const slides = [
//   { img: assets.hero2, alt: 'Handbags' },
//   { img: assets.hero3, alt: 'Summer style' },
// ]

// const Hero = () => {
//   const [current, setCurrent] = useState(0)

//   // autoplay
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % slides.length)
//     }, 4500)
//     return () => clearInterval(timer)
//   }, [])

//   const goTo = (index) => setCurrent(index)
//   const next = () => setCurrent((prev) => (prev + 1) % slides.length)
//   const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

//   return (
//     <div className='relative flex flex-col sm:flex-row overflow-hidden border border-gray-400 bg-[#fdf8f5]'>

//       <style>{`
//         @keyframes floatY {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-14px); }
//         }
//         @keyframes fadeSlideIn {
//           from { opacity: 0; transform: translateX(24px) scale(0.98); }
//           to { opacity: 1; transform: translateX(0) scale(1); }
//         }
//         .hero-float {
//           animation: floatY 5s ease-in-out infinite;
//         }
//         .hero-slide-enter {
//           animation: fadeSlideIn 0.6s ease-out;
//         }
//       `}</style>

//       {/* Hero Left Side */}
//       <div className='w-full sm:w-1/2 flex items-center justify-center py-14 sm:py-0 z-10'>
//         <div className='text-[#414141] px-6 sm:px-0'>
//           <div className='flex items-center gap-2'>
//             <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
//             <p className='font-medium text-sm md:text-base tracking-wide'>OUR BESTSELLERS</p>
//           </div>

//           <h1 className='prata-regular text-4xl sm:py-3 lg:text-6xl leading-[1.15] text-[#2b2622]'>
//             Latest<br />Arrivals
//           </h1>

//           <p className='text-sm md:text-base text-[#6b6258] max-w-xs mt-1 mb-4'>
//             Curated pieces, styled for the season — from statement bags to everyday essentials.
//           </p>

//           <div className='flex items-center gap-2 cursor-pointer group'>
//             <p className='font-semibold text-sm md:text-base'>SHOP NOW</p>
//             <p className='w-8 md:w-11 h-[1px] bg-[#414141] transition-all duration-300 group-hover:w-14'></p>
//           </div>
//         </div>
//       </div>

//       {/* Hero Right Side — sliding image */}
//       <div
//         className='relative w-full sm:w-1/2 min-h-[420px] sm:min-h-[520px] flex items-center justify-center overflow-hidden select-none'
//       >
//         {/* decorative backdrop */}
//         <div className='absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#f2c9c2]/50 blur-2xl top-6 right-6'></div>
//         <div className='absolute w-40 h-40 rounded-full bg-[#d8bfa3]/40 blur-xl bottom-4 left-4'></div>

//         {/* active slide image */}
//         <img
//           key={current}
//           src={slides[current].img}
//           alt={slides[current].alt}
//           className='hero-slide-enter hero-float relative h-[75%] sm:h-[88%] w-auto object-contain drop-shadow-2xl z-10'
//         />

//         {/* prev / next arrows */}
//         <button
//           onClick={prev}
//           aria-label='Previous slide'
//           className='absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center text-sm transition-colors'
//         >
//           ‹
//         </button>
//         <button
//           onClick={next}
//           aria-label='Next slide'
//           className='absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center text-sm transition-colors'
//         >
//           ›
//         </button>

//         {/* dots */}
//         <div className='absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2'>
//           {slides.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => goTo(i)}
//               aria-label={`Go to slide ${i + 1}`}
//               className={`h-2 rounded-full transition-all duration-300 ${
//                 i === current ? 'w-6 bg-[#2b2622]' : 'w-2 bg-[#2b2622]/30'
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Hero


import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets'

const slides = [
  { img: assets.hero2, alt: 'Handbags' },
  { img: assets.hero3, alt: 'Summer style' },
  { img: assets.hero5, alt: 'Hero 5' },
  { img: assets.hero6, alt: 'Hero 6' },

]

const Hero = () => {
  const [current, setCurrent] = useState(0)

  // autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const goTo = (index) => setCurrent(index)
  const next = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div className='relative flex flex-col sm:flex-row overflow-hidden bg-rose-50'>

      <style>{`
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(24px) scale(0.98); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes drawLine {
          from { width: 0; }
          to { width: 2.75rem; }
        }
        @keyframes blobDrift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(10px, -12px) scale(1.05); }
        }
        .hero-float {
          animation: floatY 5s ease-in-out infinite;
        }
        .hero-slide-enter {
          animation: fadeSlideIn 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .hero-fade-up {
          opacity: 0;
          animation: fadeUp 0.7s ease-out forwards;
        }
        .hero-fade-up-1 { animation-delay: 0.1s; }
        .hero-fade-up-2 { animation-delay: 0.25s; }
        .hero-fade-up-3 { animation-delay: 0.4s; }
        .hero-fade-up-4 { animation-delay: 0.55s; }
        .hero-eyebrow-line {
          animation: drawLine 0.6s ease-out 0.1s both;
        }
        .hero-blob-1 {
          animation: blobDrift 9s ease-in-out infinite;
        }
        .hero-blob-2 {
          animation: blobDrift 11s ease-in-out infinite reverse;
        }
        .hero-arrow {
          transition: transform 0.25s ease, background-color 0.25s ease;
        }
        .hero-arrow:hover {
          transform: translateY(-50%) scale(1.08);
        }
        .hero-dot {
          transition: width 0.35s ease, background-color 0.35s ease, opacity 0.25s ease;
        }
      `}</style>

      {/* Hero Left Side */}
      <div className='w-full sm:w-1/2 flex items-center justify-center py-14 sm:py-0 z-10'>
        <div className='text-[#414141] px-6 sm:px-0'>
          <div className='flex items-center gap-2 hero-fade-up hero-fade-up-1'>
            <p className='h-[2px] bg-[#414141] hero-eyebrow-line'></p>
            <p className='font-medium text-sm md:text-base tracking-wide'>OUR BESTSELLERS</p>
          </div>

          <h1 className='hero-fade-up hero-fade-up-2 prata-regular text-4xl sm:py-3 lg:text-6xl leading-[1.15] text-[#2b2622]'>
            Latest<br />Arrivals
          </h1>

          <p className='hero-fade-up hero-fade-up-3 text-sm md:text-base text-[#6b6258] max-w-xs mt-1 mb-4'>
            Curated pieces, styled for the season — from statement bags to everyday essentials.
            Chic styles, everyday comfort, and timeless fashion—all in one collection
          </p>

          <div className='hero-fade-up hero-fade-up-4 flex items-center gap-2 cursor-pointer group'>
            <p className='font-semibold text-sm md:text-base'>SHOP NOW</p>
            <p className='w-8 md:w-11 h-[1px] bg-[#414141] transition-all duration-300 group-hover:w-14'></p>
          </div>
        </div>
      </div>

      {/* Hero Right Side — sliding image */}
      <div
        className='relative w-full sm:w-1/2 min-h-[420px] sm:min-h-[520px] flex items-center justify-center overflow-hidden select-none bg-rose-50'
      >
        {/* decorative backdrop — tinted to sit within the same warm palette */}
        <div className='hero-blob-1 absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#f2c9c2]/40 blur-2xl top-6 right-6'></div>
        <div className='hero-blob-2 absolute w-40 h-40 rounded-full bg-[#d8bfa3]/30 blur-xl bottom-4 left-4'></div>

        {/* active slide image */}
        <img
          key={current}
          src={slides[current].img}
          alt={slides[current].alt}
          className='hero-slide-enter hero-float relative h-[75%] sm:h-[88%] w-auto object-contain drop-shadow-2xl z-10'
        />

        {/* prev / next arrows */}
        <button
          onClick={prev}
          aria-label='Previous slide'
          className='hero-arrow absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center text-sm'
        >
          ‹
        </button>
        <button
          onClick={next}
          aria-label='Next slide'
          className='hero-arrow absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center text-sm'
        >
          ›
        </button>

        {/* dots */}
        <div className='absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2'>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`hero-dot h-2 rounded-full ${
                i === current ? 'w-6 bg-[#2b2622]' : 'w-2 bg-[#2b2622]/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hero
