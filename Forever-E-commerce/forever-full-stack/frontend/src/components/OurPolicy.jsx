import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-3 gap-12 text-center py-24'>
      <div className='p-8 rounded-lg hover:bg-gray-50 transition-colors duration-300 group'>
        <img src={assets.exchange_icon} className='w-12 m-auto mb-6 group-hover:scale-110 transition-transform duration-300' alt="Exchange Icon" />
        <p className='font-bold text-gray-800 text-lg'>Easy Exchange</p>
        <p className='text-gray-500 mt-2 font-light leading-relaxed'>We offer a seamless and hassle-free exchange policy for all orders.</p>
      </div>
      <div className='p-8 rounded-lg hover:bg-gray-50 transition-colors duration-300 group'>
        <img src={assets.quality_icon} className='w-12 m-auto mb-6 group-hover:scale-110 transition-transform duration-300' alt="Quality Icon" />
        <p className='font-bold text-gray-800 text-lg'>7 Days Return</p>
        <p className='text-gray-500 mt-2 font-light leading-relaxed'>Confidence in every purchase with our 7-day free return policy.</p>
      </div>
      <div className='p-8 rounded-lg hover:bg-gray-50 transition-colors duration-300 group'>
        <img src={assets.support_img} className='w-12 m-auto mb-6 group-hover:scale-110 transition-transform duration-300' alt="Support Icon" />
        <p className='font-bold text-gray-800 text-lg'>Premium Support</p>
        <p className='text-gray-500 mt-2 font-light leading-relaxed'>Our dedicated team is available 24/7 to assist with your needs.</p>
      </div>
    </div>
  )
}

export default OurPolicy
