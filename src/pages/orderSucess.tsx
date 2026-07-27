import { useNavigate } from "react-router-dom";

import "./orderSuccess.css";

const OrderSummary = () => {

    const orderId = "#" + Math.floor(Math.random() * 1000000);
    const navigate = useNavigate();

    const handleShopping =() =>{
         navigate("/products")
    }

    const handleViewOrder = () => {
        navigate("/view-order")
    }


    return (
        <div className="order-page">

            <div className="order-card">

                <div className="success-icon">
                    ✓
                </div>

                <h1>Order Placed Successfully!</h1>

                <p className="success-text">
                    Thank you for shopping with us.
                </p>

                <div className="order-details">

                    <div className="detail-row">
                        <span>Order Number</span>
                        <strong>{orderId}</strong>
                    </div>

                    <div className="detail-row">
                        <span>Payment Status</span>
                        <strong className="success">Paid</strong>
                    </div>

                    <div className="detail-row">
                        <span>Estimated Delivery</span>
                        <strong>3 - 5 Business Days</strong>
                    </div>

                </div>

                <div className="button-group">

                    <button
                        className="btn-primary"
                        onClick={handleShopping}
                    >
                        Continue Shopping
                    </button>

                    <button
                        onClick={handleViewOrder}
                        className="btn-secondary"
                    >
                        View Orders
                    </button>

                </div>

            </div>

        </div>
    );
};

export default OrderSummary;