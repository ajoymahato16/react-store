import { useState, useEffect, useRef } from "react";
import { useProductContext } from "../context/ProductContext";
import ProductCard from "../component/porductcard";
import "./product-list.css";



const Products =() => {

    const {products} = useProductContext();

    const[ visibleCount, setVisibleCount] = useState(40);

    const loaderRef = useRef<HTMLDivElement | null> (null);

    useEffect(()=>{

        const observer = new IntersectionObserver(
            (entries)=>{
                const target = entries[0];

                if(
                    target.isIntersecting && 
                    visibleCount < products.length
                ){
                    setVisibleCount(prev=>prev+40);
                }

            },
            {
                threshold:1
            }
        );
        if(loaderRef.current){
            observer.observe(loaderRef.current);
        }
        return()=> observer.disconnect();

    },[visibleCount,products.length]);

    const visibleProducts = products.slice(0, visibleCount);


    return(
        <div className="product-list">
            
            {visibleProducts.map(product => (
                <ProductCard 
                    key={product.id}
                    product={product}
                />

            ))}

            <div ref={loaderRef} style={{ height:"50px", textAlign:"center"}}>
                {visibleCount<products.length? "Loading more...":"No more products"}
            </div>
       
        </div>
    )

}

export default Products
