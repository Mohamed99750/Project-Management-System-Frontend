
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


export const fetchProjects = createAsyncThunk('projects/fetchProjects', async () => {
  const response = await fetch('/api/projects'); 
  return await response.json();
});

const projectSlice = createSlice({
  name: 'projects',
  initialState: [],
  reducers: {
    addProject: (state, action) => {
      state.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProjects.fulfilled, (state, action) => {
      return action.payload;
    });
  },
});

export const { addProject } = projectSlice.actions;
export default projectSlice.reducer;
