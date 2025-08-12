
import { AddToCart } from "../../redux/reducer/cart"
import React from 'react'
import { useDispatch } from 'react-redux'

function Product({product}) {
  const dispatch = useDispatch()

  const handleDispatch = () => {
    dispatch(AddToCart(product))
  }

  return <div>
       <div className="w-80 h-[400px] rounded-lg border-2 border-black p-2 ml-8 mt-5">
        <img className="h-60 w-60" src={product.image} alt="" />
        <div className="flex justify-between px-3 py-4 font-bold "> 
        <h1 className='text-[15px]'>{product.title}</h1>
        <h1>${product.price}</h1>
        </div>
        <button onClick={handleDispatch} className="bg-primaryColor w-full text-textColor h-12 rounded-lg ">Add to Cart</button>
       </div>

    </div>
}

export default  Product
