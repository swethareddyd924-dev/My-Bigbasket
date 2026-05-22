import { configureStore } from '@reduxjs/toolkit'; 
import cartreducer from './cartSlice'; 
import couponreducer from './couponSlice'; 
import ordersreducer from './ordersSlice';
const store = configureStore({
  reducer: {
    cart: cartreducer,     
    coupon: couponreducer,
    orders: ordersreducer,
  },
});
export default store;