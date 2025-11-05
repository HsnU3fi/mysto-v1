import {defineStore} from 'pinia'
import axios from 'axios';


export const useUserStore = defineStore('UserStore', {

    actions: {
        async getUser() {
            try {
                const response = await axios.get('/user/');
                return response.data;
            } catch (err) {
                console.log(err);
            }
        },

        async updateUser(userData) {
            console.log('userData')
            console.log(userData)
            try {
                const response = await axios.put(`/user/`, {
                    name: userData.firstName + userData.lastName,
                    email: userData.email,
                    phone: userData.phone,
                },);
                return response.data;
            } catch (err) {
                console.log(err);
            }
        },


    }

});
export const useAddressStore = defineStore('AddressStore', {

    actions: {
        async getAddress() {
            try {
                const response = await axios.get('/address/');
                return response.data;
            } catch (err) {
                console.log(err);
            }
        },

        async updateAddress(data) {
            try {
                const response = await axios.put(`/address/`, data,);
                return response.data;
            } catch (err) {
                console.log(err);
            }
        },

        async addAddressUser(data) {
            try {
                const response = await axios.post(`/address/`, data,);
                return response.data;
            } catch (err) {
                console.log(err);
            }
        },
    }

});

export const useProfileStore = defineStore('profile', {
  state: () => ({
    addresses: [],
    loading: false,
    error: null
  }),

  actions: {
      async getAddresses() {
          try {
              const response = await axios.get('/user/address/');
              this.addresses = response.data.data;
              return response.data.data;
          } catch (error) {
              this.error = error.message;
              throw error;
          } finally {
          }
      },

      async addAddress(addressData) {
          try {
              const response = await axios.post('/user/address/', addressData);
              await this.getAddresses();
              return response.data;
          } catch (error) {
              console.error('Error adding address:', error);
              this.error = error.response?.data?.message || error.message;
              throw error;
          } finally {
          }
      },

      async updateAddress(addressId, addressData) {
          try {
              const response = await axios.put(`/user/address/${addressId}`, addressData);
              await this.getAddresses();
              return response.data;
          } catch (error) {
              console.error('Error updating address:', error);
              this.error = error.response?.data?.message || error.message;
              throw error;
          } finally {
          }
      },

      async deleteAddress(addressId) {
          try {
              await axios.delete(`/user/address/${addressId}`);
              await this.getAddresses();
              return true;
          } catch (error) {
              console.error('Error deleting address:', error);
              this.error = error.response?.data?.message || error.message;
              throw error;
          } finally {
          }
      }
  }
});
