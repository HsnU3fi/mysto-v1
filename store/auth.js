import {defineStore} from 'pinia'
import axios from 'axios';


export const useAuthStore = defineStore('AuthStore', {

    actions: {
        async login(data) {
            try {
                const response = await axios.post('/login', {
                    email: data.email,
                    password: data.password
                });
                if (response.status === 200) {
                    localStorage.removeItem('token');
                    this.setTokenInLocalStorage(response.data);
                    window.location.href = '/';
                }
                return response.data;
            } catch (error) {
                console.log(error);
            }
        },
//======================================================================================================================
        async registerUser(data) {
            localStorage.removeItem('token')
            try {
                const response = await axios.post('/register', {
                    name: data.name,
                    phone: data.phone,
                    email: data.email,
                    password: data.password
                });
                if (response.status === 200) {
                    this.setTokenInLocalStorage(response.data)
                    window.location.href = '/';
                }
                return response.data;
            } catch (error) {
                console.log(error);
            }
        },

//======================================================================================================================
        async setTokenInLocalStorage(data) {
            console.log(data)
            if (data) {
                localStorage.setItem("token", JSON.stringify(data))
                return true
            }
            return false
        },
// =====================================================================================================================

    }

})

export const usePasswordStore = defineStore('PasswordStore', {
    actions: {
        async resetPassword(data) {
            try {
                const response = await axios.post('/reset-password', {
                    email: data,
                });
                return response.data;
            } catch (error) {
                console.log(error);
            }
        },
        async resetConfirm(data) {

            try {
                const response = await axios.post('/reset-password/confirm', {
                    email: data.email,
                    otp: data.otp,
                    new_password: data.new_password
                });
                if (response.status === 200) {
                    window.location.href = '/login';
                }
                    return response.data;
            } catch (error) {
                console.log(error);
            }
        },
    }
})