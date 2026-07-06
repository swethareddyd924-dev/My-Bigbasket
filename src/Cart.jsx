import { useState, useEffect } from "react"; 
import { useDispatch, useSelector } from "react-redux";
import { clearCart, decrementCart, incrementCart, removeCart } from "./cartSlice";
import { applyCoupon, resetCoupon } from './couponSlice'; 
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { QRCode } from 'react-qr-code';	
import emailjs from "@emailjs/browser";
import { addOrder } from "./ordersSlice";
import Swal from 'sweetalert2';

function Cart() {
    const dispatch = useDispatch();
    
   const [paymentMethod, setPaymentMethod] = useState('');
    const [couponInput, setCouponInput] = useState(""); 
    const [discountPercentage, setDiscountPercentage] = useState(0);
     const [customerEmail, setCustomerEmail] = useState('');
    
    const cartItems = useSelector((state) => state.cart);
    const { code, discount: reduxDiscount, applied, message } = useSelector((state) => state.coupon);

    
    const totalDiscountPercent = discountPercentage + reduxDiscount;

    const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const discountAmount = totalAmount * (totalDiscountPercent / 100);
    const taxAmount = (totalAmount - discountAmount) * 0.15; 
    const netAmount = (totalAmount - discountAmount) + taxAmount;


    useEffect(() => {
        if (cartItems.length === 0) {
            dispatch(resetCoupon());
            setDiscountPercentage(0);
        }
    }, [cartItems.length, dispatch]);
    
    const templateParams = {
        order_id: "ORDER123", 
        orders: cartItems.map(item => ({
            name: item.name,
            price: (item.price * item.quantity).toFixed(2),
            units: item.quantity,
            imageurl: item.imageurl
        })),
        cost: {
            shipping: 150,
            tax:taxAmount.toFixed(2),
            total:netAmount.toFixed(2)
        },
        email: customerEmail
    };
     
         let handleCheckout = () => {
		  let purchaseDetails = {
				orderId: "ORD-" + Math.floor(Math.random() * 1000000000),
				date: new Date().toLocaleString(),
				items: [...cartItems],
				totalPrice: netAmount
			};
	   dispatch(addOrder(purchaseDetails));
       dispatch(clearCart()); 
        emailjs.send("service_dvx650b", "template_r1qbxzt", templateParams, "5W_fkKQT_hPqCGmb_")
                .then(() => { 
                           Swal.fire({
                                  title: 'Success!',
                                  text: 'Email sent successfully',
                                   icon: 'success',
                                      confirmButtonColor: '#2563eb'
                                     });
                                     })
                                  .catch((error) => { 
                                  console.error("Email sending failed:", error); 
                              Swal.fire({
                                     title: 'Error!',
                             text: 'Email sending failed',
                               icon: 'error',
                                   confirmButtonColor: '#ef4444'
                                           });
                                        });
                                    }
                 return (
                       <div className="cart-container">
                     {cartItems.length === 0 ? (
                           <h3 className="cart-empty">Your cart is empty🛒<br /><h5>Add delicious food from the menu 🍽️</h5></h3>
                           
                       ) : (
                              <>
                   
                    <ul className="cart-list">
                        {cartItems.map((item) => (
                            <li className="cart-item" key={item.id}>
                                <img src={item.imageurl} alt={item.name} className="cart-img" />
                                <div className="cart-info">
                                    <strong>{item.name}</strong> <br />
                                    ₹{item.price}
                                </div>
                                <div className="cart-buttons">
                                   <button onClick={() => {dispatch(incrementCart(item));toast.info(`Increased quantity of ${item.name}`); }}>+</button>

                                    <span>{item.quantity}</span>
                                   <button onClick={() => {dispatch(decrementCart(item));toast.error(`Reduced quantity of ${item.name}`);}}>-</button>

                                  <button className="btn-remove" onClick={() => {
                                        dispatch(removeCart(item));
                                        toast.error(`${item.name} removed from cart!`);
                                        if (cartItems.length === 1)
                                         {dispatch(resetCoupon());}}}>Remove</button>    

                                </div>
                            </li>
                        ))}
                    </ul>

                   
                    <div className="discount-buttons">
                        <p>Apply Quick Discount:</p>
                        <button onClick={() => setDiscountPercentage(10)}>10% Off</button>
                        <button onClick={() => setDiscountPercentage(20)}>20% Off</button>
                        <button onClick={() => setDiscountPercentage(30)}>30% Off</button>
                    </div>

                    
                     <div className="coupon-input-section">
                        <input 
                            type="text" 
                            placeholder="Enter Coupon Code" 
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                        />
                        <button onClick={() => dispatch(applyCoupon(couponInput))}>Apply Coupon</button>
                      
                    </div>

                    
                    {applied && (
                        <div className="coupon-details" style={{ margin: '10px 0', padding: '10px', border: '1px solid green', borderRadius: '8px' }}>
                            <p style={{ color: "green", margin: 0 }}>
                                <strong>Applied Code:</strong> {code} ({reduxDiscount}%)
                            </p>
                        </div>
                    )}


                    <div >
		                     <label > 
                        📧 Enter your Gmail to receive order confirmation </label>
		                           <input
			                    type="email"
			                    value={customerEmail}
			                     onChange={(e) => setCustomerEmail(e.target.value)}
			                     placeholder="you@example.com"/>
                                  <button className="checkout-btn" onClick={handleCheckout}>Checkout & Send Email</button>
	                             </div>
                                 
                     
                    <div className="payment-method">
	                  <h3>💳 Select Payment Method:</h3>
	                      <button onClick={() => setPaymentMethod('qr')}>📱 QR Code</button>
	                            <button onClick={() => setPaymentMethod('card')}>💳 Card</button>
	                           </div>
                                     {paymentMethod === 'qr' && (
	                                     <div className="qr-section">
		                    <h4>Scan UPI QR to Pay ₹{netAmount.toFixed(2)}</h4>
		                        <QRCode value={`upi://pay?pa=swethareddy@ybl&pn=swethaStore&am=${netAmount.toFixed(2)}&cu=INR`} />
		                               <p>UPI ID: 8688260792-g66c@ybl</p>
	                                    </div>
	                              )}
                   
                    <div className="cart-summary">
                        <p>Total Amount: <span>₹{totalAmount.toFixed(2)}</span></p>
                        
                        <p>
                            Discount ({totalDiscountPercent}%): 
                            {totalDiscountPercent > 0 ? (
                                <span style={{ color: 'green' }}>-₹{discountAmount.toFixed(2)}</span>
                            ) : (
                                <span>No discount</span>
                            )}
                        </p>

                        <p>Tax (15%): <span>₹{taxAmount.toFixed(2)}</span></p>
                        <hr />
                        <h3>Net Amount: <span>₹{netAmount.toFixed(2)}</span></h3>
                    </div>
                     
                    
                    <button className="clear-btn" onClick={() => {
                        dispatch(clearCart());
                        dispatch(resetCoupon());
                        
                    }}>
                        Clear Cart
                    </button>
                </>

            )}
           
        </div>
    );
    }

export default Cart;