import axios from "axios";

const apiOrigin = import.meta.env.VITE_API_URL
    || (import.meta.env.PROD ? "https://pulsework-ai-student-managment.onrender.com" : "http://localhost:5000");

const baseURL = `${apiOrigin}/api/students`;

const API = axios.create({
    baseURL,
    withCredentials: true
});

// Get all students
export const getStudents = async () => {
    const response = await API.get("/");
    return response.data;
};
export const getAllStudents = getStudents;

// Get student by ID
export const getStudentById = async (id) => {
    const response = await API.get(`/${id}`);
    return response.data;
};

// Add student
export const addStudent = async (student) => {
    const response = await API.post("/", student, { withCredentials: true });
    return response.data;
};
export const createStudent = addStudent;

// Update student
export const updateStudent = async (id, student) => {
    const response = await API.put(`/${id}`, student, { withCredentials: true });
    return response.data;
};
export const updateStudentById = updateStudent;

// Delete student
export const deleteStudent = async (id) => {
    const response = await API.delete(`/${id}`);
    return response.data;
};
export const deleteStudentById = deleteStudent;

// Register student
export const registerStudent = async (student) => {
    const response = await API.post("/register", student, { withCredentials: true });
    return response.data;
};

// Login student
export const loginStudent = async (student) => {
    const response = await API.post("/login", student, { withCredentials: true });
    return response.data;
};

// Logout student
export const logoutStudent = async () => {
    const response = await API.post("/logout");
    return response.data;
};

// Get student profile
export const getProfile = async () => {
    const response = await API.get("/profile");
    return response.data;
};