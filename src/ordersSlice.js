import { createSlice } from "@reduxjs/toolkit";
let ordersSlice = createSlice({
  name: "orders", 
  initialState: [],

  reducers: {
    addOrder: (state, action) => {
      state.push(action.payload);
    },
  },
});
export let { addOrder } = ordersSlice.actions;
export default ordersSlice.reducer;