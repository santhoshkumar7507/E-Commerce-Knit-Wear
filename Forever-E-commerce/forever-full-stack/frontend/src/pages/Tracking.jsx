import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import axios from 'axios'
import { toast } from 'react-toastify'

const Tracking = () => {
    const { orderId } = useParams()
    const { backendUrl, token, currency } = useContext(ShopContext)
    const [order, setOrder] = useState(null)

    const fetchOrderData = async () => {
        try {
            // Load mock orders from localStorage first
            const mockOrders = JSON.parse(localStorage.getItem('mockOrders')) || [];
            let foundOrder = mockOrders.find(o => o._id === orderId);
            
            // If not found in mock, try backend (although it returns empty in test mode)
            if (!foundOrder && token) {
                const response = await axios.post(backendUrl + '/api/order/userorders', {}, { headers: { token } })
                if (response.data.success) {
                    foundOrder = response.data.orders.find(o => o._id === orderId)
                }
            }
            
            setOrder(foundOrder)
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchOrderData()
    }, [token, orderId])

    if (!order) {
        return <div className='py-20 text-center text-gray-500'>Loading tracking details...</div>
    }

    const steps = ['Order Placed', 'Shipped', 'Out for Delivery', 'Delivered']
    const currentStatusIndex = steps.indexOf(order.status) === -1 ? 0 : steps.indexOf(order.status)

    return (
        <div className='border-t pt-10 sm:pt-16'>
            <div className='text-2xl'>
                <Title text1={'TRACK'} text2={'ORDER'} />
            </div>

            <div className='mt-10 flex flex-col lg:flex-row gap-12'>
                
                {/* Left Side: Progress Timeline */}
                <div className='flex-1 bg-gray-50 p-8 rounded-lg'>
                    <h3 className='text-xl font-medium mb-8'>Shipment Progress</h3>
                    <div className='relative'>
                        {steps.map((step, index) => (
                            <div key={index} className='flex items-start mb-10 last:mb-0'>
                                <div className='flex flex-col items-center mr-4'>
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${index <= currentStatusIndex ? 'bg-green-500 border-green-500' : 'bg-white border-gray-300'}`}>
                                        {index <= currentStatusIndex && (
                                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className={`w-0.5 h-10 ${index < currentStatusIndex ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                    )}
                                </div>
                                <div>
                                    <p className={`font-medium ${index <= currentStatusIndex ? 'text-black' : 'text-gray-400'}`}>{step}</p>
                                    {index === currentStatusIndex && <p className='text-sm text-green-600'>Active</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className='mt-10 pt-8 border-t border-gray-200'>
                        <p className='text-sm text-gray-500'>Estimated Delivery:</p>
                        <p className='text-lg font-medium'>By {new Date(order.date + 5 * 24 * 60 * 60 * 1000).toDateString()}</p>
                    </div>
                </div>

                {/* Right Side: Order Summary & Address */}
                <div className='lg:w-1/3 flex flex-col gap-8'>
                    <div className='border p-6 rounded-lg'>
                        <h3 className='text-lg font-medium mb-4'>Delivery Address</h3>
                        <div className='text-gray-600 text-sm flex flex-col gap-1'>
                            <p className='font-bold text-black'>{order.address.firstName} {order.address.lastName}</p>
                            <p>{order.address.street}</p>
                            <p>{order.address.city}, {order.address.state} {order.address.zipcode}</p>
                            <p>{order.address.country}</p>
                            <p className='mt-2'><span className='font-medium'>Phone:</span> {order.address.phone}</p>
                        </div>
                    </div>

                    <div className='border p-6 rounded-lg'>
                        <h3 className='text-lg font-medium mb-4'>Order Items</h3>
                        {order.items.map((item, index) => (
                            <div key={index} className='flex gap-4 mb-4 last:mb-0'>
                                <img src={item.image[0]} className='w-16 h-20 object-cover rounded' alt="" />
                                <div>
                                    <p className='text-sm font-medium'>{item.name}</p>
                                    <p className='text-xs text-gray-500'>Size: {item.size} | Qty: {item.quantity}</p>
                                    <p className='text-sm mt-1'>{currency}{item.price}</p>
                                </div>
                            </div>
                        ))}
                        <div className='mt-4 pt-4 border-t flex justify-between font-bold'>
                            <p>Total Amount</p>
                            <p>{currency}{order.amount}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Tracking
