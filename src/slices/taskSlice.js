import { createSlice } from '@reduxjs/toolkit';

const initialState = { tasks: [], isLoading: false };

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setTasks: (state, action) => {
      state.tasks = action.payload;
    },
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    updateTask: (state, action) => {
      const index = state.tasks.findIndex((task) => task._id === action.payload._id);
      if (index !== -1) state.tasks[index] = action.payload;
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task._id !== action.payload);
    },
    updateTaskStatus: (state, action) => {
      const { taskId, status } = action.payload;
      const task = state.tasks.find(task => task._id === taskId);
      if (task) task.status = status;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    }
  },
});

export const { setTasks, addTask, updateTask, deleteTask, updateTaskStatus, setLoading } = taskSlice.actions;
export default taskSlice.reducer;
