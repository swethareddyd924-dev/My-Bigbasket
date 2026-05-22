import { createSlice } from "@reduxjs/toolkit";
import { coupons } from './coupons';

const couponSlice = createSlice({
    name: "coupon",
    initialState: {
        code: "",
        discount: 0,
        applied: false,
        message: ""
    },
    reducers: {
        applyCoupon: (state, action) => {
            const finalCouponCode = action.payload.toUpperCase();

            if (coupons[finalCouponCode]) {
                state.code = finalCouponCode;
                state.discount = coupons[finalCouponCode];
                state.applied = true;
                state.message = `Coupon "${finalCouponCode}" applied! You get ${coupons[finalCouponCode]}% off.`;
            }
             else {
                state.applied = false;
                state.discount = 0;
                state.message = "Invalid Coupon Code";
            }
        },
        resetCoupon: (state) => {
            state.code = "";
            state.discount = 0;
            state.applied = false;
            state.message = "";
        }
    }
});

export const { applyCoupon, resetCoupon } = couponSlice.actions;
export default couponSlice.reducer;