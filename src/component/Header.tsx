import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

import LoginApp from "../pages/Login";
import CartItem from "./cartItem";

import "./header.css"


const Header = () => {
    
    const [showLogin, setShowLogin] = useState(false);
    const {user, logout} = useAuth();
    const{cart} = useCart();
    const[showCart, setShowCart] = useState(false);

    function onClose() {
        setShowCart(false);
    }
  
    
    return(
        <>

            <header className="header">
                <div className="logo">
                    <img 
                        src="https://i0.wp.com/onegroupnetwork.com/wp-content/uploads/2020/09/dummy-logo-3b.png"
                        alt="logo"
                    />
                </div>
                <nav className="nav">
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/Cart">Carts</Link>
                    <Link to="/Checkout">Checkout</Link>
                </nav>
                <div className="cart">
                    <span onClick={()=>setShowCart(true)}>🛒 {cart.reduce((total,item)=>total+item.quantity,0)}</span>
                     {showCart &&(
                        <CartItem onClose={onClose} />
                     )}
                </div>
                {user?(
                    <div className="user-section">
                        <span className="user-name"> Welcome, {user.firstName } {user.lastName }</span>
                        <button className="btn-login" onClick={logout}>Logout</button>
                    </div>

                ):(
                    <button className="btn-login" onClick={()=> setShowLogin(true)}>
                        Login
                    </button>

                )}


            </header>

                {showLogin && (
                    <LoginApp 
                        onClose={()=> setShowLogin(false)}
                        onLogin ={()=>setShowLogin(false)}
                    />
                )

                }

        
        </>
    )

}

export default Header