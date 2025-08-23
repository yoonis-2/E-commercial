
import { combineReducers, configureStore } from "@reduxjs/toolkit"
import newCartSlice from "../reducer/cart"
import storage from "redux-persist/lib/storage"
import persistReducer from "redux-persist/es/persistReducer"


const config = {
    key: "roots",
    storage
}

const allReducers = combineReducers({
    newCart: newCartSlice
})

const reducers = persistReducer(config,allReducers)

const CartConfig = configureStore({
    reducer : reducers
})

export default CartConfig