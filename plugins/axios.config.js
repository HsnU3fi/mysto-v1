import axios from 'axios';

export default function () {
    // Set the base URL for API requests
    axios.defaults.baseURL = 'https://mysto-dev.liara.run/api/';
    // Add a request interceptor
    axios.interceptors.request.use((config) => {
        try {
            // Safely parse the token from localStorage
            const token = JSON.parse(localStorage.getItem('token'));

            if (token && token.data && token.data.access_token) {
                // If the token exists and is valid, set it in the Authorization header
                config.headers.Authorization = `Bearer ${token.data.access_token}`;
            } else {
                // If no token, remove any existing Authorization header
                delete config.headers.Authorization;
            }
        } catch (error) {
            console.error('Error reading token from localStorage:', error);
            // Remove Authorization header if token parsing fails
            delete config.headers.Authorization;
        }

        return config;
    }, (error) => {
        // Handle request errors
        console.error('Request error:', error);
        return Promise.reject(error);
    });

    // Add a response interceptor to handle token refresh logic
    axios.interceptors.response.use(
        (response) => {
            // Simply return the response data if the request is successful
            return response;
        },
        async (error) => {
            const originalRequest = error.config;

            // If the response status is 401 (Unauthorized), attempt to refresh the token
            if (error.response?.status === 401 && !originalRequest._retry) {
                originalRequest._retry = true; // Prevent infinite retry loops

                try {
                    // Get the refresh token from localStorage
                    const refreshToken = JSON.parse(localStorage.getItem('refreshToken'));

                    if (!refreshToken || !refreshToken.data || !refreshToken.data.refresh_token) {
                        throw new Error('No refresh token available');
                    }

                    // Make the request to refresh the token
                    const response = await axios.post('/refresh', {
                        refreshT_oken: refreshToken.data.refresh_token,
                    });

                    // Extract the new access token and refresh token from the response
                    const { access_token, refresh_token } = response.data;

                    // Store the new tokens in localStorage
                    localStorage.setItem('token', JSON.stringify({ data: { access_token } }));
                    localStorage.setItem('refreshToken', JSON.stringify({ data: { refresh_token } }));

                    // Retry the original request with the new access token
                    originalRequest.headers.Authorization = `Bearer ${access_token}`;

                    return axios(originalRequest); // Retry the original request
                } catch (refreshError) {
                    console.error('Refresh token failed:', refreshError);
                    // If refreshing the token fails, clear tokens and redirect to login
                    localStorage.removeItem('token');
                    localStorage.removeItem('refreshToken');
                    // window.location.href = '/login'; // Redirect to login
                    return Promise.reject(refreshError);
                }
            }

            // If the error is not 401 or other error, just reject the promise
            return Promise.reject(error);
        }
    );
}
