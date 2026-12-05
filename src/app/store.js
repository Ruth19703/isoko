
import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";
import uiReducer from "../features/ui/uiSlice";
import ordersReducer from "../features/orders/ordersSlice";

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

// Load saved orders from localStorage
function loadOrders() {
  try {
    const savedOrders = localStorage.getItem("isoko-orders");

    return savedOrders
      ? JSON.parse(savedOrders)
      : undefined;
  } catch (error) {
    console.error("Could not load saved orders:", error);
    return undefined;
  }
}

// Create Redux store
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
    orders: ordersReducer,
  },

  preloadedState: {
    cart: loadCart(),
    orders: loadOrders(),
  },
});

// Save cart and orders whenever Redux state changes
store.subscribe(() => {
  try {
    const state = store.getState();

    localStorage.setItem(
      "isoko-cart",
      JSON.stringify(state.cart)
    );

    localStorage.setItem(
      "isoko-orders",
      JSON.stringify(state.orders)
    );
  } catch (error) {
    console.error("Could not save Isoko data:", error);
  }
});
