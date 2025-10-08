import { createSlice } from "@reduxjs/toolkit";

interface AdminState {
  adminInfo: any | null; // can be { email, name, token, etc. }
  isAuthenticated: boolean;
}

// Load from localStorage if exists
const storedAdmin = localStorage.getItem("adminInfo");
const initialState: AdminState = {
  adminInfo: storedAdmin ? JSON.parse(storedAdmin) : null,
  isAuthenticated: !!storedAdmin,
};

const adminAuthSlice = createSlice({
  name: "adminAuth",
  initialState,
  reducers: {
    setAdminCredentials: (state, action: any) => {
      state.adminInfo = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem("adminInfo", JSON.stringify(action.payload));
    },
    logoutAdmin: (state) => {
      state.adminInfo = null;
      state.isAuthenticated = false;
      localStorage.removeItem("adminInfo");
    },
  },
});

export const { setAdminCredentials, logoutAdmin } = adminAuthSlice.actions;
export default adminAuthSlice.reducer;
