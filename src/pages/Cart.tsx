import { useCart } from "../context/CartContext";
import { useCheckout } from "../context/checkoutContext";
import { useNavigate } from "react-router-dom";
import "./cart.css";


const Cart = () =>{

    const navigate =  useNavigate();
    const {cart} = useCart();
    const {checkoutCart} = useCheckout();
    
    const total = cart.reduce((sum,item)=>
        sum + item.price * item.quantity,0
    )

    const handleCheckout = () => {
        checkoutCart(cart);
        navigate("/checkout");
    }   

    const continueShopping = () =>{
     navigate("/products")
    }

    const {removeFromCart}=useCart();
    const {clearCart} = useCart();


    if(cart.length===0)
    {
        return(
            <div className="empty-checkout">
                <h2>Your Cart is empty</h2>
                <p>Add products to  your Cart.</p>

                <button onClick={continueShopping}>
                    Continue Shopping
                </button>
            </div>
        )

    }else{        
        return (
        <div className="cartholder">
                <div className="cartheader"><button className="btn-remove" onClick={()=> clearCart()}>Clear Cart</button></div>
                {
                    cart.map(item=>(

                        <div className="item-row" key={item.id}>
                            <h3>{item.title}</h3>
                            <p>Qty:{item.quantity}</p>
                            <p>INR: {item.price}</p>
                            <button onClick={()=>removeFromCart(item.id)} className="btn-remove">Remove from Cart</button>
                        </div>
                    ))
                }

                <div className="total-row">
                    <h3>Total</h3>
                    <p>{total.toFixed(2)}</p>
                </div>
                <div className="cart-btn">
                    <button className="place-order" onClick={handleCheckout}>
                        Proceed to Checkout
                    </button>
                </div>
                


            </div>
        )
    }
}
export default Cart