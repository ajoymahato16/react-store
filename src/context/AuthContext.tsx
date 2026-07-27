import { createContext,useContext, useEffect, useState, ReactNode } from "react";
import { getCurrentUser } from '../api/authApi'; 

interface AuthContextType {
    user:any;
    login:(user:any) => void;
    logout:()=>void;
}


const AuthContext = createContext<AuthContextType | null>(null);


export const AuthProvider =({

    children

}:{children:ReactNode}

) =>{
    const[user, setUser] = useState<any>(null);
    useEffect(()=>{
        validateUser();
    },[])

    const validateUser = async()=>{
        
        const token = localStorage.getItem("accessToken");

        if(!token) return;

        try{

            const user =  await getCurrentUser(token);

            setUser(user);

        } catch(error){
            localStorage.removeItem("accessToken");
        }



    };

    const login = (userData:any)=>{

        localStorage.setItem(
            "accessToken", userData.accessToken
        );
        setUser(userData);
    }

    const logout =() =>{

        localStorage.removeItem(
            "acessToken"
        )
        setUser(null);
    }


    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>

    )

};

export const useAuth =() =>{

    const context = useContext(AuthContext);

    if(!context){
        throw new Error(
            "useAuth Must be used inside Provider"
        );
    }
    return context;

}