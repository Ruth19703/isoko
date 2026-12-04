
import { createSlice } from "@reduxjs/toolkit";
import { itemAdded } from "../cart/cartSlice";

const initialState = {
  cartOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,

  reducers: {
    cartOpened(state) {
      state.cartOpen = true;
    },

    cartClosed(state) {
      state.cartOpen = false;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(itemAdded, (state) => {
      state.cartOpen = true;
    });
  },
});

export const { cartOpened, cartClosed } = uiSlice.actions;

export default uiSlice.reducer;
