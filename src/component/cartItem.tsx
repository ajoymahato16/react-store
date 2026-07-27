import { useCart } from "../context/CartContext"

function CartItem({onClose}){


   const {cart} = useCart();
    const total = cart.reduce((sum,item)=>
        sum + item.price * item.quantity,0
    )


    return (

       <div className="cartholder">
        <div className="header-row">
            <button onClick={onClose}>Close</button>
        </div>
        {
            cart.map(item=>(

                <div className="item-row" key={item.id}>
                    <h3>{item.title}</h3>
                    <p>Qty:{item.quantity}</p>
                    <p>INR: {item.price}</p>                    
                </div>
            ))
        }

        <div className="total-row">
            <h3>Total</h3>
            <p>{total}</p>
        </div>
        </div>
    )

}

export default CartItem