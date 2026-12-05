
import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";
import uiReducer from "../features/ui/uiSlice";

// Load saved cart from localStorage
function loadCart() {
  try {
    const savedCart = localStorage.getItem("isoko-cart");

    return savedCart ? JSON.parse(savedCart) : undefined;
  } catch (error) {
    console.error("Could not load saved cart:", error);
    return undefined;
  }
}

// Create Redux store
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
  },

  preloadedState: {
    cart: loadCart(),
  },
});

// Save cart whenever Redux state changes
store.subscribe(() => {
  try {
    localStorage.setItem(
      "isoko-cart",
      JSON.stringify(store.getState().cart)
    );
  } catch (error) {
    console.error("Could not save cart:", error);
  }
});
