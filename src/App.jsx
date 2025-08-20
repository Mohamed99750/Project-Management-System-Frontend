/* eslint-disable no-unused-vars */
import * as React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegisterForm from './components/Auth/register/Register';
import Home from "./pages/Home/Home";
import LoginForm from './components/Auth/login/login';
import { Provider } from "react-redux";
import store from "./app/store";
import UserProfile from "./components/profilePage/ProfilePage";
import ProtectedRoute from './components/privateRoute/PrivateRoute';
import TaskPage from './components/taskDashboard/TaskDashboard';
import TaskStatistics from './components/taskStatistics/TaskStatistics';
import Layout from './components/layout/Layout';
import { useState } from 'react';
import Sidebar from './components/sidebar/Sidebar';

function App() {
  const [showCreateTask, setShowCreateTask] = useState(false); // State for toggling Create Task

  return (
    <Provider store={store}>
      <Router>
        <Sidebar setShowCreateTask={setShowCreateTask} /> {/* Pass the setShowCreateTask function */}
        <Routes>
          {/* Main routes */}
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LoginForm />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route
              index
              element={
                <TaskPage/>
              }
            />
            <Route path="profile/:id" element={<UserProfile />} />
            <Route path="taskstatistics" element={<TaskStatistics />} />
          </Route>
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
