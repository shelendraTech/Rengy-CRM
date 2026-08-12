import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("user");
const savedToken = localStorage.getItem("accessToken");

const initialState = {
  user: savedUser
    ? JSON.parse(savedUser)
    : null,

  accessToken: savedToken || null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setCredentials: (state, action) => {
      const { user, accessToken } =
        action.payload;

      state.user = user;
      state.accessToken = accessToken;

      // Save access token
      localStorage.setItem(
        "accessToken",
        accessToken
      );

      // Save user
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );
    },

    clearCredentials: (state) => {
      state.user = null;
      state.accessToken = null;

      localStorage.removeItem(
        "accessToken"
      );

      localStorage.removeItem(
        "user"
      );
    },
  },
});

export const {
  setCredentials,
  clearCredentials,
} = authSlice.actions;

export default authSlice.reducer;