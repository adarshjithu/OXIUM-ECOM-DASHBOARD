// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import productReducer from './slices/productSlice'
import addProductReducer from './slices/addProductSlice'
import adminAuthReducer from './slices/adminAuthSlice'

const store = configureStore({
  reducer: {
    product: productReducer,
    addProduct:addProductReducer,
    admin:adminAuthReducer
  },
});

export default store;

// Types for useSelector/useDispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
