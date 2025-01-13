import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  username: "",
  password: "",
};

export const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setUsername: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
    },

    setPassword: (state, action: PayloadAction<string>) => {
      state.password = action.payload;
    },
  },
});

export const { setUsername, setPassword } = loginSlice.actions;

export default loginSlice.reducer;
