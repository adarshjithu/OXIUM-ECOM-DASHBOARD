import { createSlice } from "@reduxjs/toolkit";

const initialState:any = {
  products: [],
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setAllProducts: (state, action) => {
      state.products = action.payload;
    },

    toggleFeatured: (state, action:any) => {
        state.products = state.products.map((product:any) =>
          product._id === action.payload
            ? { ...product, isFeatured: !product.isFeatured }
            : product
        );
      },
    toggleStatus: (state, action:any) => {
        state.products = state.products.map((product:any) =>
          product._id === action.payload
            ? { ...product, isActive: !product.isActive }
            : product
        );
      },
      setDealOfTheDay: (state, action: any) => {
        state.products = state.products.map((product:any) => {
          if (product._id === action.payload) {
            return { ...product, isDealOfTheDay: true };
          }
          if (product.isDealOfTheDay) {
            return { ...product, isDealOfTheDay: false };
          }
          return product;
        });
      },
  },
});

export const { setAllProducts ,toggleFeatured,setDealOfTheDay,toggleStatus} = productSlice.actions;
export default productSlice.reducer;
