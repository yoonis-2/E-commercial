import { CalculatePrice, RemoveItems } from '../redux/reducer/cart'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

function Cart() {
    const cartItems = useSelector((state) => state.newCart.item)
    const totalPrice = useSelector((state) => state.newCart.totalPrice)
    const dispatch = useDispatch()

    const handleRemove = (itemindex) => {
        dispatch(RemoveItems(itemindex))
        dispatch(CalculatePrice())
    }
    
    useEffect(() => {
        dispatch(CalculatePrice())
    },[]) 
    


    return (
        <div>

        <div className="flex flex-wrap justify-center">
            {
                cartItems.map((data,index) => {
                    return  <div className="bg-gray-800 w-full flex text-white justify-evenly mx-40 mt-20">
                   <img className="w-28" src={data.image} alt="" />
                   <h3 className="font-bold pt-10">{data.title}</h3>
                   <h3 className="font-bold pt-10">{data.price}</h3>
                   <div>
                   <button onClick={() => handleRemove(index)} className="bg-white text-black px-4 py-2 rounded-md mt-8">Remove</button>
                   </div>
                </div>
            })
            
        }
        </div>
        <div className='ml-40 mb-40 '>
            <hr className='w-[950px] border-1 border-gray-800 mt-10 ' />
            <h1 className='text-3xl font-bold'>${totalPrice}</h1>
        </div>
        </div>
       
    )

}

export default  Cart
