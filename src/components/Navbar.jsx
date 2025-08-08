import React, { useEffect, useRef, useState } from 'react'
import Container from './Container'
import { FaBarsStaggered, FaCartPlus, FaUserCheck } from 'react-icons/fa6'
import { IoMdArrowDropdown } from 'react-icons/io'
import { FaSearch } from 'react-icons/fa'

const Navbar = () => {
    let [category, setCategory] = useState(false)
    let [accShow, setAccShow] = useState(false)
    let cateRef = useRef();
    let accRef = useRef();

   useEffect(()=>{
         document.addEventListener("click",(e)=>{
            if(cateRef.current.contains(e.target)){
               setCategory(!category)   
            }else{
               setCategory(false)  
            }
            if(accRef.current.contains(e.target)){
                setAccShow(!accShow)
            }else{
                setAccShow(false)
            }
        })
   },[category,accShow])
 
  return (
    <section className='bg-[#F5F5F3] py-4'>
    <Container>
       <div className="flex items-center">
        <div className="w-1/4 relative">
            <div className="flex items-center" ref={cateRef}>
                <FaBarsStaggered />
                <h2 className='pl-2'>Shop by Category</h2>
            </div>
            {category &&
            <div className="bg-[#262626] py-3 absolute top-[55px] left-0 w-full z-[2]">
                <ul>
                    <li className='text-[14px] text-[rgba(255,255,255,0.71)] font-dm pl-3 hover:pl-6 duration-300 ease-in-out hover:text-[#fff] py-2'>Accesories</li>
                    <li className='text-[14px] text-[rgba(255,255,255,0.71)] font-dm pl-3 hover:pl-6 duration-300 ease-in-out hover:text-[#fff] py-2'>Furniture</li>
                    
                    <li className='text-[14px] text-[rgba(255,255,255,0.71)] font-dm pl-3 hover:pl-6 duration-300 ease-in-out hover:text-[#fff] py-2'>Electronics</li>
                    
                    <li className='text-[14px] text-[rgba(255,255,255,0.71)] font-dm pl-3 hover:pl-6 duration-300 ease-in-out hover:text-[#fff] py-2'>Clothes</li>
                    
                    <li className='text-[14px] text-[rgba(255,255,255,0.71)] font-dm pl-3 hover:pl-6 duration-300 ease-in-out hover:text-[#fff] py-2'>Bags</li>
                    
                    <li className='text-[14px] text-[rgba(255,255,255,0.71)] font-dm pl-3 hover:pl-6 duration-300 ease-in-out hover:text-[#fff] py-2'>Home appliances</li>
                </ul>
            </div>
            }
        </div>
        <div className="w-2/4">
            <div className="relative">
                <input className='w-full border-2 border-[#262626] py-3 px-3 rounded-full bg-[#fff]' type="search" placeholder='Search....' />
                <div className="absolute top-[50%] right-4 translate-y-[-50%]">
                    <FaSearch />
                </div>
            </div>
        </div>
        <div className="w-1/4 relative">
            <div className="flex justify-end gap-5">
                <div className="flex" ref={accRef}>
                    <FaUserCheck />
                <IoMdArrowDropdown />
                </div>
                <FaCartPlus />
            </div>
            {accShow &&
            <div className="w-[200px] absolute top-[55px] left-[100px] z-[2]">
                <ul>
                    <li className='text-[14px] text-[rgba(255,255,255,0.71)] font-dm py-2 bg-[#262626] hover:bg-[#fff] hover:text-[#262626] text-center'>My Account</li>
                    <li className='text-[14px] text-[rgba(255,255,255,0.71)] font-dm py-2 bg-[#262626] hover:bg-[#fff] hover:text-[#262626] text-center'>My Log Out</li>
                   
                </ul>
            </div>
            }
        </div>
       </div>
    </Container>
    </section>
  )
}

export default Navbar