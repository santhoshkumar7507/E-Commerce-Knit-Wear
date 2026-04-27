import React from 'react'

const NewsletterBox = () => {

    const onSubmitHandler = (event) => {
        event.preventDefault();
    }

  return (
    <div className='text-center bg-gray-50 py-12 px-4 rounded-xl border border-gray-100 mt-20 shadow-sm'>
      <p className='text-3xl font-light text-gray-800 tracking-tight'>Stay in the Loop</p>
      <p className='text-gray-500 mt-3 text-sm md:text-base max-w-lg mx-auto leading-relaxed'>
        Subscribe to our newsletter and be the first to know about new arrivals, exclusive offers, and the latest fashion trends.
      </p>
      <form onSubmit={onSubmitHandler} className='w-full sm:w-2/3 lg:w-1/2 flex flex-col sm:flex-row items-center gap-0 mx-auto my-8 overflow-hidden rounded-full border border-gray-300 focus-within:border-black transition-colors duration-300'>
        <input className='w-full sm:flex-1 outline-none px-6 py-4 text-sm bg-white' type="email" placeholder='your@email.com' required/>
        <button type='submit' className='w-full sm:w-auto bg-black text-white text-xs font-bold tracking-widest px-10 py-4 hover:bg-gray-800 transition-colors duration-300'>JOIN NOW</button>
      </form>
      <p className='text-[10px] text-gray-400 uppercase tracking-widest'>Get 20% off your first order by subscribing</p>
    </div>
  )
}

export default NewsletterBox
