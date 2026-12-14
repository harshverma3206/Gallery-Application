import { createSlice, createAsyncThunk, isAnyOf } from "@reduxjs/toolkit";
import api from "../../api/client";
import { logout } from "../auth/authSlice";

export const fetchPosts = createAsyncThunk("posts/fetch", async () => {
  const res = await api.get("/");
  if (!Array.isArray(res.data?.data)) {
    console.log("Unexpected response:", res.data);
    throw new Error("Server did not return a photo list");
  }
  return res.data.data;
});
export const addPost = createAsyncThunk("posts/add", async (form) => (await api.post("/create-post", form)).data.post);
export const deletePost = createAsyncThunk("posts/delete", async (id) => {
  await api.delete(`/${id}`);
  return id;
});

const initialState = { items: [], loading: false, uploading: false, error: null };

const slice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchPosts.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchPosts.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(addPost.pending, (s) => { s.uploading = true; s.error = null; })
      .addCase(addPost.fulfilled, (s) => { s.uploading = false; })
      .addCase(deletePost.fulfilled, (s, a) => { s.items = s.items.filter((p) => p._id !== a.payload); })
      .addCase(logout.fulfilled, () => initialState)
      .addMatcher(isAnyOf(fetchPosts.rejected, addPost.rejected, deletePost.rejected), (s, a) => {
        s.loading = false;
        s.uploading = false;
        s.error = a.error.message;
      });
  },
});

export default slice.reducer;
