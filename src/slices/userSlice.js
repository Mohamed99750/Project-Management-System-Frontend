import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:8000/api/users";

export const fetchSingleUser = createAsyncThunk(
  "users/fetchSingleUser",
  async ({ token, userId }, thunkAPI) => {
    try {
      const response = await axios.get(`${API_URL}/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to fetch user.");
    }
  }
);


export const updateUser = createAsyncThunk(
  "users/update",
  async ({ token, userId, userData }, thunkAPI) => {
    try {
      const response = await axios.put(`${API_URL}/${userId}`, userData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data; 
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to update user.");
    }
  }
);


const userSlice = createSlice({
  name: "users",
  initialState: {
    singleUser: null,
    status: "idle", 
    error: null,
  },
  reducers: {
    setUser: (state, action) => {
      state.singleUser = action.payload; 
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSingleUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchSingleUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.singleUser = action.payload;
      })
      .addCase(fetchSingleUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(updateUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.singleUser = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { setUser } = userSlice.actions;
export default userSlice.reducer;
