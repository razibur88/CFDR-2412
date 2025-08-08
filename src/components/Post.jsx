import React from 'react'
import Product from "../assets/p.png"
import { Link } from 'react-router-dom'
import { FaCartArrowDown, FaHeart } from 'react-icons/fa6'
import { IoGitCompare } from 'react-icons/io5'

const Post = ({ allPage }) => {

    return (
        <>
           <div className="flex flex-wrap justify-between">
             {allPage.map((item) => (
                <div className="w-[32%]">
                    <div className="relative group">
                        <Link>
                            <img src={item.thumbnail} alt="" />
                        </Link>
                        <div className="bg-[#fff] absolute left-0 bottom-0 w-full opacity-0 group-hover:opacity-100">
                            <ul className='pr-2 pt-4 pb-4'>
                                <li className='flex justify-end items-center gap-4'> <span>Add to Wish List</span> <FaHeart /></li>
                                <li className='flex justify-end items-center gap-4 py-2'> <span>Compare</span> <IoGitCompare /></li>
                                <li className='flex justify-end items-center gap-4'> <span>Add to Cart</span> <FaCartArrowDown /></li>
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
           </div>
        </>
    )
}

export default Post