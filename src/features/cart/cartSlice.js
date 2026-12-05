
import { createSelector, createSlice } from "@reduxjs/toolkit";

// Available discount coupons
const COUPONS = {
  MURAKOZE10: 0.1,
  ISOKO20: 0.2,
};

// Initial cart state
const initialState = {
  items: [],
  coupon: null,
  couponError: null,
  cartMessage: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    // Add a product to the cart
    itemAdded(state, action) {
      const {
        id,
        title,
        price,
        thumbnail,
        stock = 0,
      } = action.payload;

      const existing = state.items.find(
        (item) => item.id === id
      );

      // Product already exists in cart
      if (existing) {
        if (existing.qty >= existing.stock) {
          state.cartMessage = `Maximum available stock for ${existing.title} has been reached.`;
          return;
        }

        existing.qty += 1;
        state.cartMessage = `${existing.title} quantity updated.`;
        return;
      }

      // Prevent adding unavailable products
      if (stock <= 0) {
        state.cartMessage = `${title} is currently out of stock.`;
        return;
      }

      // Add new product
      state.items.push({
        id,
        title,
        price,
        thumbnail,
        stock,
        qty: 1,
      });

      state.cartMessage = `${title} added to your cart.`;
    },

    // Change product quantity
    quantityChanged(state, action) {
      const { id, qty } = action.payload;

      const item = state.items.find(
        (product) => product.id === id
      );

      if (!item) return;

      // Remove product when quantity reaches zero
      if (qty <= 0) {
        state.items = state.items.filter(
          (product) => product.id !== id
        );

        state.cartMessage = `${item.title} removed from your cart.`;
        return;
      }

      // Prevent quantity exceeding stock
      if (qty > item.stock) {
        item.qty = item.stock;

        state.cartMessage = `Only ${item.stock} units of ${item.title} are available.`;
        return;
      }

      // Update quantity
      item.qty = qty;
      state.cartMessage = `${item.title} quantity updated.`;
    },

    // Remove an individual product
    itemRemoved(state, action) {
      const item = state.items.find(
        (product) => product.id === action.payload
      );

      if (!item) return;

      state.items = state.items.filter(
        (product) => product.id !== action.payload
      );

      state.cartMessage = `${item.title} removed from your cart.`;
    },

    // Apply a discount coupon
    couponSubmitted(state, action) {
      const code = String(action.payload || "")
        .trim()
        .toUpperCase();

      if (!code) {
        state.couponError = "Please enter a coupon code.";
        return;
      }

      if (COUPONS[code]) {
        state.coupon = code;
        state.couponError = null;
        state.cartMessage = `Coupon ${code} applied successfully!`;
      } else {
        state.couponError = `"${code}" is not a valid coupon.`;
      }
    },

    // Remove applied coupon
    couponRemoved(state) {
      state.coupon = null;
      state.couponError = null;
      state.cartMessage = "Coupon removed.";
    },

    // Clear feedback message
    cartMessageCleared(state) {
      state.cartMessage = null;
    },

    // Clear the entire cart
    cartCleared() {
      return { ...initialState };
    },
  },
});

// Export Redux actions
export const {
  itemAdded,
  quantityChanged,
  itemRemoved,
  couponSubmitted,
  couponRemoved,
  cartMessageCleared,
  cartCleared,
} = cartSlice.actions;

// ----------------------------------
// CART SELECTORS
// ----------------------------------

// Get all cart items
export const selectCartItems = (state) => state.cart.items;

// Get total number of products in cart
export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.qty,
      0
    )
);

// Calculate subtotal
export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.price * item.qty,
      0
    )
);

// Get applied coupon discount
export const selectDiscount = createSelector(
  [selectSubtotal, (state) => state.cart.coupon],
  (subtotal, coupon) =>
    Math.round(
      subtotal * (COUPONS[coupon] ?? 0)
    )
);

// Calculate delivery fee
// Free delivery for orders of 65,000 RWF or more
export const selectDeliveryFee = createSelector(
  [selectSubtotal],
  (subtotal) => {
    if (subtotal === 0 || subtotal >= 65000) {
      return 0;
    }

    return 3900;
  }
);

// Calculate final total
export const selectTotal = createSelector(
  [selectSubtotal, selectDiscount, selectDeliveryFee],
  (subtotal, discount, delivery) =>
    subtotal - discount + delivery
);

// Coupon selectors
export const selectCoupon = (state) => state.cart.coupon;

export const selectCouponError = (state) =>
  state.cart.couponError;

// Cart feedback selector
export const selectCartMessage = (state) =>
  state.cart.cartMessage;

// Export reducer
export default cartSlice.reducer;
