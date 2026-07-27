import AppRoutes from "./routes/AppReoutes";
import { ProductProvider } from "./context/ProductContext";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { CheckoutProvider } from "./context/checkoutContext";
import './App.css';


function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <CheckoutProvider>
              <AppRoutes />
          </CheckoutProvider>          
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
