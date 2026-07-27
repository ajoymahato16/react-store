import { createContext,useContext, useEffect, useState, ReactNode } from "react";
import { fetchProduct } from "../api/productsApi";
import { Product } from "../api/useProducts";



interface ProductContextType {
    products:Product[]
}

const ProductContext = createContext<ProductContextType | null>(null);

interface ProductProviderProps {
    children: ReactNode;
}
export const ProductProvider = ({children}:ProductProviderProps)=>{
    const [products,setProducts] = useState<Product[]>([])

    useEffect(()=>{
        loadProducts();
    },[]);

    async function loadProducts() {
        const data = await fetchProduct();
        setProducts(data)
    }


    return(
        <ProductContext.Provider
            value={{products}}
            >
             {children}
        </ProductContext.Provider>
    );

};



export const useProductContext = () =>{
    const context = useContext(ProductContext);

    if(!context){
        throw new Error(
            "useProductContext must be used insie ProductProvider"
        );
    }
    return context;
}

