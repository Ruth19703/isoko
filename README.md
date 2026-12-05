# Isoko – Redux-Powered Shopping Cart


## 1. Project Overview

Isoko (meaning *market* in Kinyarwanda) is a small online marketplace designed to demonstrate how modern React applications manage server state and global application state.

The application allows users to browse products, explore categories, search and filter products, add products to a shopping cart, update quantities, apply discount coupons, and review their shopping totals.

The main objective of this workshop is to build a shopping cart using **Redux Toolkit**, while using **TanStack Query** to manage product data retrieved from an external API.

Isoko also demonstrates how to organize a React application into reusable components, manage application state, persist shopping cart data, and create a responsive user interface.

## 2. Workshop Objectives

By completing this workshop, we demonstrate the ability to:

- Configure a Redux store using Redux Toolkit.
- Create and manage cart and UI slices.
- Use `useSelector` to read data from the Redux store.
- Use `useDispatch` to dispatch Redux actions.
- Fetch and manage products using TanStack Query.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove individual products and clear the cart.
- Prevent customers from exceeding available stock.
- Apply and remove discount coupons.
- Calculate subtotal, discounts, delivery fees, and total prices.
- Use memoized selectors with `createSelector`.
- Control the shopping cart drawer through Redux UI state.
- Persist shopping cart data using localStorage.
- Inspect Redux actions using Redux DevTools.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| Vite | Development server and build tool |
| Tailwind CSS v4 | Responsive styling |
| Redux Toolkit | Global application state management |
| React Redux | Connecting React components to Redux |
| TanStack Query | Fetching and caching product data |
| Axios | Making HTTP requests |
| React Router | Application navigation |
| Font Awesome | Icons |
| DummyJSON API | Sample product data |
| localStorage | Persisting cart and order data |

## 4. Application Architecture

Isoko separates server state from client application state.

### Product data – TanStack Query

Product information comes from the DummyJSON API.

TanStack Query manages:
- Fetching products.
- Loading states.
- Error states.
- Retrying failed requests.
- Caching previously retrieved data.
- Refreshing product information when necessary.

### Shopping cart and interface – Redux Toolkit

Redux Toolkit manages application state that needs to be shared across components.

The cart state includes:
- Shopping cart items.
- Product quantities.
- Coupon information.
- Coupon validation errors.
- Cart feedback messages.

The UI state includes:
- Cart drawer visibility.
- Application theme.
- Other shared interface settings.

### Why use both React Query and Redux?

Products are server state because they come from an external API. TanStack Query is designed to fetch, cache, and synchronize this type of data.

The shopping cart is client application state because users interact with it locally. Redux Toolkit provides a centralized and predictable way to manage those changes.

Keeping these responsibilities separate prevents unnecessary duplication of state.

## 5. Redux Data Flow

The application uses two important React Redux hooks.

```jsx
import { useDispatch, useSelector } from "react-redux";

// Read information from the Redux store
const cartItems = useSelector((state) => state.cart.items);

// Dispatch actions to update the store
const dispatch = useDispatch();

// Add a product
dispatch(itemAdded(product));
```

**useSelector:** Reads selected information from the Redux store.

**useDispatch:** Sends actions to the Redux store to update application state.

The Redux flow is:

1. A user interacts with a component.
2. The component dispatches a Redux action.
3. The relevant reducer updates the state.
4. React components using the changed state update their interface.

## 6. Main Features

### 6.1 Product Management

- Fetches products from DummyJSON.
- Displays product images, names, and prices.
- Converts demonstration prices from USD to Rwandan francs (RWF).
- Displays loading skeletons while products are loading.
- Displays an error message and retry option when requests fail.
- Supports product searching.
- Supports sorting and price filtering.
- Supports category browsing.

### 6.2 Shopping Cart

Customers can:

- Add products to their cart.
- Increase product quantities.
- Decrease product quantities.
- Remove individual products.
- Clear the entire cart.
- View the number of items in the cart.
- See cart feedback messages.
- Open and close the cart drawer.

Adding the same product multiple times increases its quantity instead of creating duplicate cart entries.

### 6.3 Stock Validation

The application checks product stock before allowing quantity increases.

- Products cannot be added when stock is unavailable.
- Cart quantities cannot exceed available stock.
- Setting a quantity to zero removes the product.
- The interface provides feedback when a stock limit is reached.

### 6.4 Discount Coupons

Isoko supports two demonstration coupon codes:

| Coupon | Discount |
|---|---:|
| MURAKOZE10 | 10% |
| ISOKO20 | 20% |

Coupon codes are case-insensitive.

Invalid coupon codes display an error message. Customers can also remove an applied coupon.

### 6.5 Cart Calculations

The cart calculates:

- Subtotal.
- Coupon discount.
- Delivery fee.
- Final total.

These values are derived from the cart state using Redux selectors and memoization.

The application uses RWF for its displayed prices. Its delivery threshold and delivery fee are demonstration marketplace settings.

### 6.6 Cart Drawer

The shopping cart opens as a slide-over drawer.

It includes:
- A cart overlay.
- Product details and quantities.
- Quantity controls.
- Remove buttons.
- Coupon form.
- Cart summary.
- Clear cart functionality.
- Checkout entry point.
- Empty cart message.

The drawer can be closed using the close button, overlay, or Escape key. It is designed to work on smaller screens as well as desktop screens.

### 6.7 Cart Persistence

The shopping cart is saved in browser localStorage using the key:

```text
isoko-cart
```

This means the cart remains available after refreshing the browser.

The cart drawer itself is not persisted and starts closed when the application loads.

### 6.8 Order Management

The application includes a local demonstration order flow.

Order information can be stored in localStorage using:

```text
isoko-orders
```

The demonstration order system is separate from a real payment gateway. Orders should not be considered paid unless a payment service is connected and payment is confirmed.

## 7. Project Structure

The project follows a feature-based folder organization.

```text
isoko/
│
├── public/
│
├── src/
│   │
│   ├── api/
│   │   └── products.js
│   │
│   ├── app/
│   │   ├── Providers.jsx
│   │   └── store.js
│   │
│   ├── components/
│   │   ├── EntryPage.jsx
│   │   ├── Header.jsx
│   │   └── Sidebar.jsx
│   │
│   ├── features/
│   │   ├── cart/
│   │   │   ├── CartDrawer.jsx
│   │   │   ├── CartItem.jsx
│   │   │   ├── CartSummary.jsx
│   │   │   └── cartSlice.js
│   │   │
│   │   ├── orders/
│   │   │   └── ordersSlice.js
│   │   │
│   │   ├── products/
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductGrid.jsx
│   │   │   ├── useCategories.js
│   │   │   └── useProducts.js
│   │   │
│   │   └── ui/
│   │       └── uiSlice.js
│   │
│   ├── pages/
│   │   ├── Categories.jsx
│   │   └── CategoryProducts.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── devtools-session.json
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: The structure above describes the main project organization. Additional files may be added as the application develops.*

## 8. Installation and Setup

### Requirements

- Node.js
- npm
- Visual Studio Code or another code editor
- A modern web browser

### Step 1: Clone the repository

```bash
git clone https://github.com/niyomubyeyi150-sudo/isoko.git
```

### Step 2: Enter the project directory

```bash
cd isoko
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

Vite will display a local development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser to use Isoko.

### Step 5: Create a production build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 9. Testing Checklist

The following checks should be performed to verify the shopping cart functionality.

| Test | Expected result |
|---|---|
| Add a product | Product appears in the cart |
| Add the same product twice | Quantity increases |
| Increase quantity | Quantity increases within stock |
| Exceed stock | Quantity cannot exceed available stock |
| Set quantity to zero | Product is removed |
| Remove a product | Selected product disappears |
| Clear cart | All cart items are removed |
| Apply MURAKOZE10 | 10% discount is applied |
| Apply ISOKO20 | 20% discount is applied |
| Enter an invalid coupon | Error message appears |
| Remove coupon | Discount is removed |
| Check cart totals | Calculations are correct |
| Refresh the page | Cart data is restored |
| Reopen application | Cart drawer starts closed |
| Press Escape | Cart drawer closes |
| Use a mobile screen | Cart drawer remains usable |

## 10. Redux DevTools

Redux DevTools helps developers inspect the application's state and actions.

For this workshop:

1. Install the Redux DevTools browser extension.
2. Open the Isoko application.
3. Open the browser developer tools.
4. Navigate to Redux DevTools.
5. Add products to the cart.
6. Change product quantities.
7. Apply a coupon.
8. Remove products.
9. Inspect the actions and state changes.

The extension also supports time-travel debugging, allowing developers to move backward and forward through application actions.

The workshop submission should include the exported session file:

```text
devtools-session.json
```

## 11. Deployment

The project is deployed using Vercel.

**Live application:**  
https://isoko-rimf-one.vercel.app/

**GitHub repository:**  
https://github.com/niyomubyeyi150-sudo/isoko

The production deployment uses the `main` branch.

To publish new changes:

```bash
git add .
git commit -m "Update Isoko shopping cart"
git push origin main
```

Vercel can automatically build and deploy the updated application when changes are pushed to the connected production branch.

## 12. Learning Outcomes

Through this workshop, we practiced:

- Building reusable React components.
- Understanding Redux Toolkit and Redux slices.
- Reading and updating global state.
- Managing server state with TanStack Query.
- Using Axios for API requests.
- Creating memoized selectors.
- Validating shopping cart quantities.
- Managing coupons and cart calculations.
- Persisting application data with localStorage.
- Debugging application state with Redux DevTools.
- Organizing a React application using feature-based architecture.

## 13. Conclusion

Isoko demonstrates how Redux Toolkit and TanStack Query can work together in a modern React application.

TanStack Query handles product data retrieved from the API, while Redux Toolkit manages the shopping cart and shared interface state.

The project provides practical experience with state management, API integration, reusable components, data persistence, and responsive frontend development.

**Isoko – Bringing the marketplace closer to everyone.**

