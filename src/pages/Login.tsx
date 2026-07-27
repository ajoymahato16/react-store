import { useState } from "react";


interface logginAppProps{
    onClose:()=> void;
    onLogin:(user:any)=> void;
}

const LoginApp = ({onClose, onLogin}:logginAppProps) => {

    const [logindata, setLoginData] = useState({
        userName:"",
        password:""
    });

    const [loginLoader, setLoginLoader] = useState(false);

    const handleSubmit = async ( event: React.FormEvent<HTMLFormElement>) =>{        
        
        event.preventDefault();

        try{
            setLoginLoader(true);
            const response = await fetch(
                "https://dummyjson.com/auth/login",{
                    method:'POST',
                    headers:{'Content-type':'application/json'},
                    body: JSON.stringify({
                        username: logindata.userName, 
                        password: logindata.password,
                        expiresInMins:30,
                    }),                    
                   credentials:'include'
                }
            )
              
            
            const data = await response.json()
            localStorage.setItem("accessToken",data.accessToken);
            console.log(data.accessToken);
            onLogin(data);
            onClose();    
            console.log("success", data)        

        } catch(error){
            setLoginLoader(false)
            console.error(error);
            

        }finally{
            setLoginLoader(false);

        }

    }

  function handleChange(e:React.ChangeEvent<HTMLInputElement>) {
        const{name, value} = e.target;

        setLoginData((prev) => ({
            ...prev,
            [name]:value

        })
    )
  }

    return (
        <div className="modal-overlay">
            <div className="modal">
                 <h2>Login</h2>
                <form onSubmit={handleSubmit}>

                   
                <input
                    type="text"
                    name="userName"
                    placeholder="Username"
                    value={logindata.userName}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={logindata.password}
                    onChange={handleChange}
                />

                <div className="actions">
                    <button className="btn-login" type="submit">
                         {loginLoader ? "Logging in..." : "Login"}
                    </button>
                    <button className="btn-cancel" type="button" onClick={onClose}>
                    Cancel
                    </button>
                </div>

                </form>
            </div>
        </div>
    )


}
export default LoginApp