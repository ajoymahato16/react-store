import ProductCard from "../component/porductcard"
import { useProductContext } from "../context/ProductContext";
import "./home.css"


const  Home = () => {
    const {products} = useProductContext();
    
    const featuredProduts = products.slice(0,20);

    
    return(
        <div className="home-productlist">
            {featuredProduts.map(product=>(
                <ProductCard 
                    key={product.id} 
                    product={product}
                />
            ))}
        </div>
    );
};

export default Home