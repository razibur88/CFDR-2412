import React, { useContext } from 'react'
import Container from './Container'
import Product from "../assets/p.png"
import { FaCartArrowDown, FaHeart } from 'react-icons/fa6'
import { IoGitCompare } from 'react-icons/io5'
import { ApiData } from './ContextApi'
import Slider from 'react-slick'
import { Link } from 'react-router-dom'

const Newarrivals = () => {
    let data = useContext(ApiData)
    let ProductSlice = {
         slidesToShow: 4,
        slidesToScroll: 1,
    }
    
  return (
    <div>
        <Container>
            <h2 className='text-[#262626] font-dm text-[36px] font-bold'>New Arrivals</h2>

            <div className="">
                <Slider {...ProductSlice}>

                {data.map((item)=>(

                <div className="w-[24%]">
                    <div className="relative group">
                        <Link to="/product">
                        <img src={item.thumbnail} alt="" />
                        </Link>
                        <div className="bg-[#fff] absolute left-0 bottom-0 w-full opacity-0 group-hover:opacity-100">
                        <ul className='pr-2 pt-4 pb-4'>
                            <li className='flex justify-end items-center gap-4'> <span>Add to Wish List</span> <FaHeart /></li>
                            <li  className='flex justify-end items-center gap-4 py-2'> <span>Compare</span> <IoGitCompare /></li>
                            <li  className='flex justify-end items-center gap-4'> <span>Add to Cart</span> <FaCartArrowDown /></li>
                        </ul>
                    </div>
                    </div>
                    
                    <div className="flex justify-between">
                        <div className="">
                            <h3>{item.title}</h3>
                            <p>Black</p>
                        </div>
                        <p>${item.price}</p>
                    </div>
                </div>
                ))}
                </Slider>
            </div>
        </Container>
    </div>
  )
}

export default Newarrivals