import React from 'react'
import Container from './Container'
import Logo from "../assets/logo.png"

const Header = () => {
  return (
    <Container>
       <div className="flex py-3 items-center">
        <div className="">
            <img src={Logo} alt="" />
        </div>
        <div className="mx-auto">
            <ul className='flex gap-x-5'>
                <li className='text-[#262626] font-dm text-[14px] font-bold active:text-amber-700'><a href="#">Home</a></li>
                <li className='text-[#262626] font-dm text-[14px] font-bold'><a href="#">Shop</a></li>
                <li className='text-[#262626] font-dm text-[14px] font-bold'><a href="#">About</a></li>
                <li className='text-[#262626] font-dm text-[14px] font-bold'><a href="#">Contacts</a></li>
                <li className='text-[#262626] font-dm text-[14px] font-bold'><a href="#">Journal</a></li>
            </ul>
        </div>
       </div>
    </Container>
  )
}

export default Header