import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id: "0",
    name: "Dhanush",
  },
  {
    id: "1",
    name: "Jacob",
  },
  {
    id: "2",
    name: "Dhivakar",
  },
];

export const postUserSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
});

export const selectAllUsers = (state) => state.users;

export default postUserSlice.reducer;
