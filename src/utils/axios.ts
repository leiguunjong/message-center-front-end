import axios from 'axios';

// Create an Axios instance
const apiClient = axios.create({
    baseURL: 'http://127.0.0.1:3000', // Replace with your API base URL
    timeout: 60000, // Request timeout in milliseconds
});

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        // Add authorization token or other headers if needed
        const token = localStorage.getItem('access_token');
        if (token) {
            (config as any).headers = {
                ...(config as any).headers,
                Authorization: `Bearer ${token}`,
            };
        }
        return config;
    },
    (error) => {
        // Handle request error
        return Promise.reject(error);
    }
);

// Response interceptor
// apiClient.interceptors.response.use(
//     (response) => {
//         // Handle successful response
//         return response.data;
//     },
//     (error) => {
//         // Handle response error
//         console.error('API Error:', error.response || error.message);
//         return Promise.reject(error);
//     }
// );

// Export the Axios instance
export default apiClient;