import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";
import cartReducer from "../features/cart/cartSlice";

const enhancer =
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__();

export const store = configureStore(
  {
    reducer: {
      counter: counterReducer,
      cart: cartReducer,
    },
    preloadedState: {
      counter: {
        value: 100,
      },
      cart: {
        items: [{ id: 1, name: `Item 1` }],
      },
    },
  },
  enhancer
);
