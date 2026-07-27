import { Product } from "../api/useProducts";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useCheckout } from "../context/checkoutContext";
import { useNavigate } from "react-router-dom";

interface ProductProps{
     product: Product;   
}



const ProductCard = ({product}:ProductProps) => {
const {addToCart} = useCart();
const {buyNow} = useCheckout();
const navigate = useNavigate();

const handlbuy = () => {
    buyNow(product)
    navigate("/checkout");
}

    return (

        <div className="product-card">
            <h3>{product.title}</h3>  
            <Link
                to={`/products/${product.id}`}
                >
                <img 
                    src={product.thumbnail}
                    alt={product.title}
                />
            </Link>
            
            <p>INR: {product.price}</p>    
            
            <div className="product-action">                
                <button className="btn-cart" onClick={()=>addToCart(product)}>
                    Add To Cart
                </button>
                <button className="btn-buy" onClick={handlbuy}>
                    Buy Now
                </button>
            </div>                
        </div>
    )

}

export default ProductCard