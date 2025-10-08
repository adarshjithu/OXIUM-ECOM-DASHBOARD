import { createSlice } from "@reduxjs/toolkit";

const initialState: any = {
    attributes: [],
};

const addProductSlice = createSlice({
    name: "addProduct",
    initialState,
    reducers: {
        setAttributesList: (state, action) => {
            state.attributes.push(action.payload);
        },
    },
});

export const { setAttributesList } = addProductSlice.actions;
export default addProductSlice.reducer;
