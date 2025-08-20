import axios from "axios";

const API_URL = "http://localhost:8000/api"; // Replace with your actual API URL

const api = axios.create({
    baseURL: API_URL,
});

export const fetchTasks = async (token) =>
    api
        .get("/tasks", { headers: { Authorization: `Bearer ${token}` } })
        .then((response) => response.data);

export const createTask = async (task, token) =>
    api
        .post("/tasks", task, { headers: { Authorization: `Bearer ${token}` } })
        .then((response) => response.data);

export const updateTask = async (task, token) =>
    api
        .put(`/tasks/${task._id}`, task, {
            headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => response.data);

export const deleteTaskFromApi = async (taskId, token) =>
    api
        .delete(`/tasks/${taskId}`, {
            headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => response.data);
