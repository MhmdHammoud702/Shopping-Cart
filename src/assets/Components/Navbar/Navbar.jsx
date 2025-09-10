import React from 'react'
import logo from '../../logo.png'
import { BiShoppingBag } from 'react-icons/bi'

const Navbar = ({count,cart,showCart}) => {

  return (
    <div className='fixed z-10 w-full h-35 flex items-center justify-between py-5 px-5 sm:px-8 md:px-15 bg-amber-50'>
        <div className=''>
        <img src={logo} className='w-[100px]' alt="" />
        </div>
        <div className='text-5xl relative'>
        <button className='cursor-pointer' onClick={()=> showCart(!cart)}><BiShoppingBag/></button>
        {count !=0 &&
        <div className='absolute top-7 right-7 font-bold border-1 border-black text-sm bg-white w-6 h-6 rounded-full text-center'>{count}</div>}
        </div>
    </div>
  )
}

export default Navbar