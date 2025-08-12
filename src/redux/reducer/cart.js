import { createSlice } from "@reduxjs/toolkit"


const cartSlice = createSlice({
    name: "newCart",
    initialState:{
        item:[]
    },
    reducers:{
        AddToCart:(state,Xog) => {
            const newData = Xog.payload // data
            state.item.push(newData)
          
            
        }
    }
})
export const {AddToCart} = cartSlice.actions
export default cartSlice.reducer