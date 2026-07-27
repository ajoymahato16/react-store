import { useCart } from "../context/CartContext";
import { useCheckout } from "../context/checkoutContext";
import { useNavigate } from "react-router-dom";

import "./checkout.css";

const Checkout = () => {
    const {
        items,
        subtotal,
        shipping,
        tax,
        total
    } = useCheckout();

const {type, clearCheckout} = useCheckout();
const { clearCart} = useCart();
const navigate = useNavigate()



const handlePlaceOrder = () =>{
    if(type === "cart"){
        clearCart()
    }
    clearCheckout();
    navigate("/order-success");    
}
const continueShopping = () =>{
   navigate("/products")
}


    if(items.length === 0){
        return(
             <div className="empty-checkout">
            <h2>Your checkout is empty</h2>
            <p>Add products before proceeding to checkout.</p>

            <button onClick={continueShopping}>
                Continue Shopping
            </button>
        </div>
        )

    }else{

        return (
            <div className="checkout-container">

                
                <h1 className="checkout-title">Checkout</h1>

                <div className="checkout-layout">

                    {/* LEFT SIDE */}

                    <div className="checkout-products">

                        {items.map(item => (

                            <div className="checkout-card" key={item.id}>

                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="checkout-image"
                                />

                                <div className="checkout-info">

                                    <h3>{item.title}</h3>

                                    <p className="price">
                                        ₹ {item.price}
                                    </p>

                                    <p>
                                        Quantity :
                                        <strong> {item.quantity}</strong>
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* RIGHT SIDE */}

                    <div className="order-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹ {subtotal}</span>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>₹ {shipping}</span>
                        </div>

                        <div className="summary-row">
                            <span>GST (18%)</span>
                            <span>₹ {tax.toFixed(2)}</span>
                        </div>

                        <hr />

                        <div className="summary-row total">
                            <span>Total</span>
                            <span>₹ {total.toFixed(2)}</span>
                        </div>

                        <button onClick={handlePlaceOrder} className="place-order">
                            Place Order
                        </button>

                    </div>

                </div>

            </div>
        );   
    }

};

export default Checkout;