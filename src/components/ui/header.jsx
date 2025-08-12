
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

function Header(){
    const items = useSelector((state) => state.newCart.item)
    return <div className="flex justify-between px-10 py-2 bg-secondaryColor text-textColor " >
        <h1 className="font-bold text-2xl">Logo</h1>
        <div >
            <ul className="flex gap-14 py-1 text-xl">
                <Link to="/"><li>Home</li></Link>
                <Link to="/shop"><li>Shop</li></Link>
                <Link to="/cart"><i className="fa-solid fa-cart-shopping text-2xl"><span className="absolute top-0 text-xl">({items.length})</span></i></Link>
            </ul>
        </div>
    </div>
}

export default Header