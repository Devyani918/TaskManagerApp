export const BASE_URL = "https://localhost:8000";

// utils/apiPath.js
export const API_PATHS = {
    AUTH: {
        REGISTER: "/api/auth/register", //Register a new user (Admin or Member)
        LOGIN: "/api/auth/login", //Authenticate user & return JWT token
        GET_PROFILE: "/api/auth/profile", //Get logged-in user details
    },

    USERS: {
        GET_ALL_USERS: "/api/users", //Get all users (Admin only)
        GET_USER_BY_ID: (userId) => `/api/users/${userId}`, //Get user by ID
        CREATE_USER: "/api/users", //Create a new user (Admin only)
        UPDATE_USER: (userId) => `/api/users/${userId}`, //Update user details
        DELETE_USER: (userId) => `/api/users/${userId}`, //Delete a user
    },

    TASKS: {
        GET_DASHBOARD_DATA: "/api/tasks/dashboard-data", //Get Dashboard Data
        GET_USER_DASHBOARD_DATA: "/api/tasks/user-dashboard-data", //Get user Dashboard Data
        GET_ALL_TASKS: "/api/tasks", //Get All tasks
        GET_TASK_BY_ID: (taskId) => `/api/tasks/${taskId}`, //Get task by ID
        CREATE_TASK: "/api/tasks", //Create a new task (Admin only)
        UPDATE_TASK: (taskId) => `/api/tasks/${taskId}`, //Update task details
        DELETE_TASK: (taskId) => `/api/tasks/${taskId}`, //Delete a task

        UPDATE_TASK_STATUS: (taskId) => `/api/`
    }
}