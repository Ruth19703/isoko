
import { createSlice } from "@reduxjs/toolkit";
import { itemAdded } from "../cart/cartSlice";

const getSavedTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.localStorage.getItem("isoko-theme") === "dark"
    ? "dark"
    : "light";
};

const initialState = {
  cartOpen: false,
  theme: getSavedTheme(),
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

    themeToggled(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
    },

    themeSet(state, action) {
      state.theme = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(itemAdded, (state) => {
      state.cartOpen = true;
    });
  },
});

export const {
  cartOpened,
  cartClosed,
  themeToggled,
  themeSet,
} = uiSlice.actions;

export default uiSlice.reducer;
