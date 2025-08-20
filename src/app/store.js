import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../slices/authSlice';
import taskReducer from '../slices/taskSlice';
import userReducer from '../slices/userSlice';



const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    tasks: taskReducer,
    // tasks: taskReducer,
  },
});

export default store;
