import { createSlice } from "@reduxjs/toolkit";

 let cartSlice=createSlice({
      name:"cart",
      initialState:[],
      reducers:{
        addToCart:(state,action)=>{
            let existingItem=state.find(item=>item.name===action.payload.name);
            if(existingItem){
                existingItem.quantity += 1;
            }
            else{
                state.push({...action.payload,quantity:1});
            }
        },
        incrementCart: (state, action) => {
    let item = state.find(
      (item) => item.name === action.payload.name
    );
    if (item) {
      item.quantity += 1;
    }
  },
  decrementCart: (state, action) => {
  let item = state.find(
    (item) => item.name === action.payload.name
  );

  if (item.quantity > 1) {
    item.quantity -= 1;
  } else {
    return state.filter(
      (item) => item.name !== action.payload.name
    );
  }
},
        removeCart: (state, action) => {
  let item = state.findIndex(
    (item) => item.name === action.payload.name
  );

  if (item !== -1) {
    state.splice(item, 1);
  }
},
clearCart:()=>[],
      },
});
export const {addToCart, incrementCart,decrementCart,removeCart,clearCart} = cartSlice.actions;
export default cartSlice.reducer;