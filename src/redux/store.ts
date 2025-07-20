// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import productReducer from './slices/productSlice'

const store = configureStore({
  reducer: {
    product: productReducer,
  },
});

export default store;

// Types for useSelector/useDispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
