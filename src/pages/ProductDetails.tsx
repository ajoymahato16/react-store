import { useParams } from "react-router-dom"
import { useProductContext } from "../context/ProductContext"
import { useCart } from "../context/CartContext";
import { useCheckout } from "../context/checkoutContext";
import { useNavigate } from "react-router-dom";

import "./productdetails.css";


const ProductDetails = () => {


    const {addToCart} = useCart();

    const {id} = useParams();
    const {buyNow} = useCheckout();
    const navigate = useNavigate();
    const {products} = useProductContext();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    const handleBuyNow = () => {
        if(!product) return;
        
        buyNow(product);
        navigate("/checkout");
    }

    if(!product){
        return <h2> Loading Product...</h2>
    }


    return(
        <div className="product-details">
            <div className="product-image">
                <img 
                    src={product.thumbnail}
                    alt={product.title}
                />
            </div>
            <div className="product-info">
                <h1>{product.title}</h1>
                <h2>INR: {product.price}</h2>
                {product?.category && (
                    <p>
                        <strong>Category:</strong>{" "}
                        {product?.category}
                    </p>
                )}
                {product.ratting && (
                    <p>
                        <strong>Rating: </strong>{" "}
                        ⭐ {product.rating}
                    </p>
                )}
                {product.description && (
                    <>
                    <h3>Description</h3>
                    <p>{product.description}</p>
                    </>
                )}
                <div className="product-actions">
                    <button onClick={()=>addToCart(product)} className="btn-cart">Add To Cart</button>
                    <button onClick={handleBuyNow} className="btn-buy">Buy Now</button>
                </div>
                

            </div>
        
        </div>
    )
};

export default ProductDetails