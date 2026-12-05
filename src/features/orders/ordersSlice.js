
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: [],
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    orderCreated(state, action) {
      state.orders.unshift(action.payload);
    },

    orderStatusUpdated(state, action) {
      const { orderId, status } = action.payload;

      const order = state.orders.find(
        (item) => item.id === orderId
      );

      if (order) {
        order.status = status;
      }
    },

    ordersCleared(state) {
      state.orders = [];
    },
  },
});

export const {
  orderCreated,
  orderStatusUpdated,
  ordersCleared,
} = ordersSlice.actions;

export const selectOrders = (state) =>
  state.orders.orders;

export const selectOrderById = (state, orderId) =>
  state.orders.orders.find(
    (order) => order.id === orderId
  );

export default ordersSlice.reducer;
