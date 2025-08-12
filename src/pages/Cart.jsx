import Product from "../components/ui/product"
import React from 'react'
import { useSelector } from 'react-redux'

function Cart() {
    const cartItems = useSelector((state) => state.newCart.item)
    return (
        <div className="flex flex-wrap justify-center">
            {
           cartItems.map((data) => {
                return  <div className="bg-gray-800 w-full flex text-white justify-evenly mx-40 mt-20">
                   <img className="w-28" src={data.image} alt="" />
                   <h3 className="font-bold pt-10">{data.title}</h3>
                   <h3 className="font-bold pt-10">{data.price}</h3>
                   <div>
                   <button className="bg-white text-black px-4 py-2 rounded-md mt-8">Remove</button>
                   </div>
                </div>
            })
            
            }
        </div>
    )

}

export default  Cart
