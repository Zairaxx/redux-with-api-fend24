import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk - Action with type and a function as a payload
export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (id) => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/" + id);
    return await response.json(); // JSON becomes action.payload
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    posts: [],
    status: "idle", // "idle" | "loading" | "succeeded" | "failed"
    error: null,
  },
  reducers: {
    //Exempel på reducers
    addPost: (state,action) => {},
    removePost: (state,action) => {},
    editPost: (state,action) => {}
  },
  
  extraReducers: (builder) => {
    builder
    .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "Success!";
        console.log(action.payload);
        state.posts = action.payload;
      })
      .addCase(fetchPosts.pending, (state) => {
        state.status = "Loading";
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "Failed";
        state.error = action.error.message;
      });
  },
});


export const {addPost} = postsSlice.actions
export default postsSlice.reducer;
