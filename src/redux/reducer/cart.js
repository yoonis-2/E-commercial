import { createSlice } from "@reduxjs/toolkit"


const cartSlice = createSlice({
    name: "newCart",
    initialState:{
        item:[],
        totalPrice: 0
    },
    reducers:{
        AddToCart:(state,Xog) => {
            const newData = Xog.payload // data
            state.item.push(newData)    
        },
        RemoveItems: (state, action) => {
            const itemIndex = action.payload
            state.item = state.item.filter((_, index) => index !== itemIndex)
        },
        CalculatePrice: (state) => {
            let price =0
            state.item.forEach((data) => {
                price += data.price
            })

            state.totalPrice = price
        }


    }
})
export const {AddToCart, RemoveItems,CalculatePrice} = cartSlice.actions
export default cartSlice.reducer