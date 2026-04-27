import axios from 'axios'
import React, { useState } from 'react'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const Login = ({setToken}) => {

    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(backendUrl + '/api/user/admin',{email,password})
            if (response.data.success) {
                setToken(response.data.token)
            } else {
                toast.error(response.data.message)
            }
             
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

  return (
    <div className='min-h-screen flex items-center justify-center w-full bg-gradient-to-br from-gray-100 to-gray-200'>
        <div className='bg-white shadow-xl rounded-2xl px-10 py-12 max-w-md w-full border border-gray-100'>
            <div className='text-center mb-10'>
                <h1 className='text-3xl font-light tracking-tight text-gray-900'>Forever</h1>
                <p className='text-xs uppercase tracking-widest text-gray-400 mt-2'>Admin Authentication</p>
            </div>
            <form onSubmit={onSubmitHandler}>
                <div className='mb-6'>
                    <label className='text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block'>Email Address</label>
                    <input onChange={(e)=>setEmail(e.target.value)} value={email} className='rounded-xl w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all' type="email" placeholder='admin@forever.com' required />
                </div>
                <div className='mb-8'>
                    <label className='text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block'>Password</label>
                    <input onChange={(e)=>setPassword(e.target.value)} value={password} className='rounded-xl w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all' type="password" placeholder='••••••••' required />
                </div>
                <button className='w-full py-4 px-6 rounded-xl text-white bg-black hover:bg-gray-800 font-bold tracking-widest text-xs transition-all transform active:scale-95 shadow-lg shadow-black/10' type="submit"> 
                    LOGIN TO DASHBOARD 
                </button>
            </form>
            <p className='text-center text-gray-400 text-[10px] mt-10 uppercase tracking-widest'>© 2024 Forever E-Commerce</p>
        </div>
    </div>
  )
}

export default Login