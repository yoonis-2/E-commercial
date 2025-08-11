import { useEffect, useState } from "react"
import Product from "../components/ui/product"
import axios from "axios"


function Shop(){
     const [Data,setData] = useState([])

     const[search,setSearch] = useState("")
     const[category,setCategory] = useState("")

     const filterData = Data.filter((xog) => {
        const SearchData = xog.title.toLowerCase().includes(search.toLowerCase()) || xog.category.toLowerCase().includes(search.toLowerCase()) || xog.price.toString().includes(search)
        const Matchcategory = category ? xog.category === category : true
        return SearchData && Matchcategory 
     })


    const handleData = () => {
        axios.get("https://fakestoreapi.com/products").then((response) => {
            setData(response.data)
        }).catch(error => console.log(error))
    }
    useEffect(() => {
        handleData()

    },[])

    return <div >
        <div className="flex gap-16 mx-14 mt-20 mb-20">
        <input value={search} onChange={(e) => setSearch(e.target.value)} type="search" className="w-80 h-10 bg-gray-500 text-white rounded-lg pl-10" placeholder="Search The Product" />
        <div className="text-2xl space-x-3">
            <input onChange={() => setCategory("")} className="scale-150" name="product" type="radio" /> All
            <input onChange={() => setCategory("electronics")} className="scale-150" name="product" type="radio" /> electronics
            <input onChange={() => setCategory("jewelery")} className="scale-150" name="product"   type="radio" /> jewelery
            <input onChange={() => setCategory("men's clothing")} className="scale-150" name="product"   type="radio" /> men's clothing
            <input onChange={() => setCategory("women's clothing")} className="scale-150" name="product"   type="radio" /> women's clothing
        </div>
        </div>
        <div className="flex flex-wrap gap-10 ">

       {
           filterData.length >0 ? filterData.map((item) => {
               return (
                   <Product image={item.image} name={item.title} price={item.price}/>
                )
            })
            :
            <p className="font-bold text-4xl ml-[45%]">There's no data</p>
        }
        </div>
    </div>
}

export default Shop