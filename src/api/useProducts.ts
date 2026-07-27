import { useEffect, useState } from "react";
import { fetchProduct } from "./productsApi";


export interface Product{

    id:number;
    title:string;
    price:number;
    thumbnail:string;
}


const useProducts = () => {

    const[products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);


    useEffect(()=>{

        const loadProducts = async ()=>{
            try{

                setLoading(true);
                const data = await fetchProduct();

                setProducts(data);

            } finally{
                setLoading(false)
            }
        }

        loadProducts();
    },[]);


    return {
        products, loading
    }

}


export default useProducts

