import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authApi from "../api/authAPI";
import { fetchSingleUser } from "./userSlice";

export const registerUser = createAsyncThunk(
    "auth/registerUser",
    async (userData, { rejectWithValue }) => {
        try {
            const data = await authApi.register(userData);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data || "Registration failed");
        }
    }
);

export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async (credentials, { rejectWithValue, dispatch }) => {
        try {
            const { user, token } = await authApi.login(credentials);
            localStorage.setItem('authToken', token);
            dispatch(fetchSingleUser({ token, userId: user.id }));
            return { user, token };
        } catch (error) {
            return rejectWithValue(error.response?.data || "Login failed");
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState: {
        isAuthenticated: false,
        user: JSON.parse(localStorage.getItem('user')) || null,
        token: localStorage.getItem('authToken') || null,
        status: "idle",
        error: null,
        successMessage: null,
    },
    reducers: {
        logoutUser: (state) => {
            state.isAuthenticated = false;
            state.user = null;
            state.token = null;
            state.successMessage = "Successfully logged out.";
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            localStorage.removeItem('isAuthenticated');
        },
        resetStatus: (state) => {
            state.status = 'idle';
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.status = "loading";
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.successMessage = "Registration successful!";
                // Optionally store user info in localStorage if needed
                localStorage.setItem('user', JSON.stringify(action.payload.user));
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload || "Registration failed";
            })
            .addCase(loginUser.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export const { logoutUser, resetStatus } = authSlice.actions;
export default authSlice.reducer;
