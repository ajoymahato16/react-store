import { createContext, useContext, useState, ReactNode } from "react";

import { Product } from "../api/useProducts";



interface CartItem extends Product{
    quantity: number;
}

interface cartContextType{
    cart:CartItem[];
    addToCart:(product:Product)=>void;
    removeFromCart:(id:number)=>void;
    clearCart:()=>void;
}

const CartContent = createContext<cartContextType | null>(null);

export const CartProvider = ({
    
     children

    }:{
        children:ReactNode;
}) => {

    const[cart,setCart] = useState<CartItem[]>([]);


    const addToCart = (product:Product)=>{

        setCart(prev=>{
            const existingItem = prev.find( item=> item.id ===product.id)

            if(existingItem){                
                return prev.map(item=>item.id === product.id?{...item, quantity:item.quantity+1}:item)
            }
            return [...prev,{...product,quantity:1}]
        });

    };

    const removeFromCart = (id:number)=>{
        setCart(prev => prev.filter(item=>item.id !== id))
    };

    const clearCart =()=>{
        setCart([]);
    }

    return(
        <CartContent.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                clearCart
            }}>
                {children}
            </CartContent.Provider>
    );


};

export const useCart = () =>{

        const context = useContext(CartContent);
        if(!context){
            throw new Error(
                "useCart must be used inside CartProvider"
            );
        }
        return context;
};