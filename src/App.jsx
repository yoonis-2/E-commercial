import { Routes, Route } from "react-router-dom";
import Header from "../src/components/ui/header";
import Home from "../src/pages/home";
import Shop from "../src/pages/shop";
import Cart from "./pages/Cart";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
    </div>
  );
}

export default App;
