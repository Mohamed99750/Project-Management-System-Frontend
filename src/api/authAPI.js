import axios from 'axios';

const API_URL = 'http://localhost:8000/api/auth';

const register = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/register`, userData);
        console.log('Register response:', response.data); 
        return response.data;
    } catch (error) {
        console.error('Registration error:', error.response?.data || error);
        throw error;
    }
};

const login = async (credentials) => {
    try {
        console.log("Attempting login with credentials:", credentials);
        const response = await axios.post(`${API_URL}/login`, credentials);
        const { token, user } = response.data;

        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(user)); 
        axios.defaults.headers['Authorization'] = `Bearer ${token}`;
        return { user, token };
    } catch (error) {
        console.error("Login error:", error.response?.data || error.message);
        throw error; 
    }
};

const logout = () => {
    localStorage.removeItem('authToken');
    delete axios.defaults.headers['Authorization'];
};

export default { register, login, logout };
