const API_URL = "https://dummyjson.com/auth";

export const loginUser = async (

username: string,
password:string

)=>{
    const response = await fetch(
        `${API_URL}/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body:JSON.stringify({
                username,
                password,
                expiresInMins:30
            })
        }
    );
    return response.json();
}


export const getCurrentUser = async (token:string)=>{

    const response = await fetch(
        `${API_URL}/me`,
        {
            headers:{        
                Authorization: `Bearer ${token}`        
            }
        }
    );

    return response.json();

    
};


