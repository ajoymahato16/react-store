import { useState } from "react";

import { Outlet } from "react-router-dom";
import Header from "../component/Header";
import Footer from "../component/footer";

const Layout =() => {
     const [user, setUser] = useState(null);

return (
    <>
        <Header 
        
        
        
        />

        <main className="container">
            <Outlet/>
        </main>

        <Footer/>
    </>
)


}
export default Layout