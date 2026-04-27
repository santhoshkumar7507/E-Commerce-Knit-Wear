import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row border border-gray-400 overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300'>
      {/* Hero Left Side */}
      <div className='w-full sm:w-1/2 flex items-center justify-center py-12 sm:py-0 bg-gradient-to-br from-[#f9f9f9] to-[#ffffff]'>
            <div className='text-[#414141] px-10'>
                <div className='flex items-center gap-2 mb-2'>
                    <p className='w-10 md:w-14 h-[2px] bg-[#414141]'></p>
                    <p className='font-medium text-sm md:text-base tracking-widest text-gray-500'>OUR BESTSELLERS</p>
                </div>
                <h1 className='prata-regular text-4xl sm:py-4 lg:text-6xl leading-tight font-light'>New Season <br /> <span className='text-gray-900 font-semibold'>Latest Arrivals</span></h1>
                <div className='flex items-center gap-3 mt-4 group cursor-pointer'>
                    <p className='font-semibold text-sm md:text-lg border-b-2 border-transparent group-hover:border-black transition-all duration-300'>SHOP NOW</p>
                    <p className='w-8 md:w-12 h-[1px] bg-[#414141] group-hover:w-16 transition-all duration-300'></p>
                </div>
            </div>
      </div>
      {/* Hero Right Side */}
      <div className='w-full sm:w-1/2 overflow-hidden'>
        <img className='w-full h-full object-cover hover:scale-105 transition-transform duration-700' src={assets.hero_img} alt="Hero Banner" />
      </div>
    </div>
  )
}

export default Hero
