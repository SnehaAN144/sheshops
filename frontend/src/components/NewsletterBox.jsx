// import React from 'react'

// const NewsletterBox = () => {

//     const onSubmitHandler = (event) => {
//         event.preventDefault();
//     }

//   return (
//     <div className=' text-center'>
//       <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
//       <p className='text-gray-400 mt-3'>
//       Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
//       </p>
//       <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
//         <input className='w-full sm:flex-1 outline-none' type="email" placeholder='Enter your email' required/>
//         <button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
//       </form>
//     </div>
//   )
// }

// export default NewsletterBox


import React, { useState } from 'react'

const NewsletterBox = () => {

    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const onSubmitHandler = (event) => {
        event.preventDefault();
        setSubscribed(true);
    }

  return (
    <div className='relative text-center overflow-hidden px-6 py-14 sm:py-16'>

      <style>{`
        @keyframes floatBlob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .nl-blob-1 { animation: floatBlob 6s ease-in-out infinite; }
        .nl-blob-2 { animation: floatBlob 7s ease-in-out infinite 1s; }
        .nl-input {
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .nl-form:focus-within .nl-input-wrap {
          border-color: #2b2622;
          box-shadow: 0 0 0 3px rgba(43,38,34,0.06);
        }
        .nl-button {
          transition: background-color 0.2s ease, transform 0.15s ease;
        }
        .nl-button:hover {
          background-color: #4a4238;
        }
        .nl-button:active {
          transform: scale(0.97);
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .nl-success {
          animation: popIn 0.35s ease-out both;
        }
      `}</style>

      <div className="absolute top-0 left-0 w-full h-20 bg-rose-50"></div>
      <div className="absolute bottom-0 left-0 w-full h-20 bg-rose-50"></div>

      <div className='relative z-10'>
        <div className='flex items-center justify-center gap-2 mb-3'>
          <p className='w-8 h-[1px] bg-[#2b2622]'></p>
          <p className='text-xs tracking-widest text-[#8a7d78] font-medium'>JOIN THE LIST</p>
          <p className='w-8 h-[1px] bg-[#2b2622]'></p>
        </div>

        <p className='prata-regular text-2xl sm:text-3xl text-[#2b2622]'>Subscribe & get 20% off</p>
        <p className='text-[#8a7d78] mt-3 max-w-md mx-auto text-sm'>
          Be first to know about new arrivals, styling edits, and members-only offers — straight to your inbox, no spam.
        </p>

        {subscribed ? (
          <div className='nl-success mt-6 inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 text-sm text-[#2b2622] shadow-sm'>
            You're on the list — welcome!
          </div>
        ) : (
          <form onSubmit={onSubmitHandler} className='nl-form w-full sm:w-[420px] mx-auto my-7'>
            <div className='nl-input-wrap flex items-center gap-2 border border-transparent rounded-full bg-white pl-5 pr-1.5 py-1.5 shadow-sm'>
              <input
                className='nl-input w-full flex-1 outline-none bg-transparent text-sm text-[#2b2622] placeholder:text-[#b0a89c]'
                type="email"
                placeholder='Enter your email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type='submit' className='nl-button bg-[#2b2622] text-white text-xs tracking-wide px-7 py-3 rounded-full whitespace-nowrap'>
                SUBSCRIBE
              </button>
            </div>
          </form>
        )}

        <p className='text-[11px] text-[#b0a89c]'>No spam, unsubscribe anytime.</p>
      </div>
    </div>
  )
}

export default NewsletterBox