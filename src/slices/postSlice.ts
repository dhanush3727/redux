import { createSlice, nanoid } from "@reduxjs/toolkit";
import { sub } from "date-fns";

const initialState = [
  {
    id: 1,
    title: "Learn Redux toolkit",
    date: sub(new Date(), { minutes: 10 }).toISOString(), //just delay 10 minutes
    reactions: {
      thumbsUp: 0,
      wow: 0,
      heart: 0,
      rocket: 0,
      coffee: 0,
    },
  },
  {
    id: 2,
    title: "What IF",
    date: sub(new Date(), { minutes: 20 }).toISOString(), //just delay 20 minutes
    reactions: {
      thumbsUp: 0,
      wow: 0,
      heart: 0,
      rocket: 0,
      coffee: 0,
    },
  },
];

export const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPost: {
      // We can pass the data from here
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(title, userID) {
        return {
          payload: {
            id: nanoid(),
            title,
            userID,
            date: new Date().toISOString(),
            reactions: {
              thumbsUp: 0,
              wow: 0,
              heart: 0,
              rocket: 0,
              coffee: 0,
            },
          },
        };
      },
    },
    
    reactionAdded(state, action) {
      const { postID, reaction } = action.payload;
      const existingPost = state.find((post) => post.id === postID);
      if (existingPost) {
        existingPost.reactions[reaction]++;
      }
    },
  },
});

export const selectAllPosts = (state) => state.posts;

export const { addPost, reactionAdded } = postSlice.actions;

export default postSlice.reducer;
