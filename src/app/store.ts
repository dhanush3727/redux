import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";
import counterReducer from "../slices/counterSlice";
import postReducer from "../asychRedux/slices/postSlice";
import postUserReducer from "../asychRedux/slices/postUserSlice";

const store = configureStore({
  reducer: {
    userInfo: userReducer,
    counterInfo: counterReducer,
    posts: postReducer,
    users: postUserReducer,
  },
});

export default store;
