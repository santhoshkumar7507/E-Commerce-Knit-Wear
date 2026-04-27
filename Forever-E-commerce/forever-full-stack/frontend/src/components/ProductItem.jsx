import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import {Link} from 'react-router-dom'

const ProductItem = ({id,image,name,price}) => {
    
    const {currency} = useContext(ShopContext);

  return (
    <Link onClick={()=>scrollTo(0,0)} className='text-gray-700 cursor-pointer group' to={`/product/${id}`}>
      <div className='overflow-hidden rounded-md bg-gray-50'>
        <img className='group-hover:scale-105 transition-transform duration-500 ease-out object-cover' src={image[0]} alt={name} />
      </div>
      <div className='pt-4 px-1'>
        <p className='text-xs text-gray-500 uppercase tracking-widest mb-1'>Limited Edition</p>
        <p className='text-sm font-medium group-hover:text-black transition-colors duration-300 truncate'>{name}</p>
        <p className='text-base font-bold text-gray-900 mt-1'>{currency}{price}</p>
      </div>
    </Link>
  )
}

export default ProductItem
