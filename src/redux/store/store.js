
import { configureStore } from "@reduxjs/toolkit"
import newCartSlice from "../reducer/cart"

const CartConfig = configureStore({
    reducer:{
        newCart: newCartSlice
    }
})

export default CartConfig