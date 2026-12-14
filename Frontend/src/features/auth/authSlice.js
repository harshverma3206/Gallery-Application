import { createSlice, createAsyncThunk, isAnyOf } from "@reduxjs/toolkit";
import api from "../../api/client";

export const fetchMe = createAsyncThunk("auth/me", async () => (await api.get("/auth/me")).data);
export const signup = createAsyncThunk("auth/signup", async (body) => (await api.post("/auth/signup", body)).data);
export const login = createAsyncThunk("auth/login", async (body) => (await api.post("/auth/login", body)).data);
export const logout = createAsyncThunk("auth/logout", async () => (await api.post("/auth/logout")).data);

const slice = createSlice({
  name: "auth",
  initialState: { user: null, checked: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchMe.rejected, (s) => { s.checked = true; })
      .addCase(logout.fulfilled, (s) => { s.user = null; })
      .addMatcher(isAnyOf(fetchMe.fulfilled, signup.fulfilled, login.fulfilled), (s, a) => {
        s.user = a.payload.user;
        s.checked = true;
        s.error = null;
      })
      .addMatcher(isAnyOf(signup.pending, login.pending), (s) => { s.error = null; })
      .addMatcher(isAnyOf(signup.rejected, login.rejected), (s, a) => { s.error = a.error.message; });
  },
});

export default slice.reducer;
