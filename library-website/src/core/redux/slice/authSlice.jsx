import { createSlice } from "@reduxjs/toolkit";
import { registar,login } from "../thunks/authThunk";

const authSlice = createSlice({
  name: "auth",
  initialState:{
  user: null,
  token: null,
  loading: false,
  error: null,
},
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
  },
 extraReducers: (builder) => {
  builder

    .addCase(login.pending, (state) => {
      state.loading = true;
      state.error = null;
    })

    .addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;

      localStorage.setItem("token", action.payload.token);
    })

    .addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    .addCase(registar.pending, (state) => {
      state.loading = true;
      state.error = null;
    })

    .addCase(registar.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
    
    })

    .addCase(registar.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
}
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;