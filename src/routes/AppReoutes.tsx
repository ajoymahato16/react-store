import { Routes, Route } from "react-router-dom";
import Layout from '../pages/layout';
import Home from '../pages/Home';
import Products from '../pages/Products';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import ProductDetails from '../pages/ProductDetails';
import OrderSummary from "../pages/orderSucess";

const AppRoutes = () => {


    return (
        <Routes>

            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/Products/" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/Checkout" element={<Checkout />} />    
                <Route path="/order-success" element={<OrderSummary />} />   
            </Route>
     
        </Routes>
    )
}

export default AppRoutes