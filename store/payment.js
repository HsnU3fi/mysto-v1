import {defineStore} from 'pinia'
import axios from 'axios';



export const usePaymentStore = defineStore('PaymentStore', {
    actions: {
        submitOrder(data) {
            axios.post('/order/submit', {
                box_id: 1,
                payment_type: "cashIn",
                address_id: 1,
                payment_gateway_id: 1
            }, )
                .then(response => {

                    console.log('response');
                    console.log(response);

                    if (response.status === 200) {
                        window.location=response.data.data.redirect_url

                    } else {
                        return response.data;
                    }
                })
                .catch(error => {
                    console.log('Error occurred:', error);
                });
        },
        verifyOrder(orderId) {
            axios.post('/order/verify', {
                order_id: orderId,

            }, )
                .then(response => {

                    console.log('response');
                    console.log(response);

                    if (response.status === 200) {
                        console.log(response.data.data)

                    } else {
                        return response.data;
                    }
                })
                .catch(error => {
                    console.log('Error occurred:', error);
                });
        },


        async payment(id) {
            try {
                const response = await axios.get('/payment/callback?reference_code='+id);
                if (response.status === 200) {
                    console.log(response.data)
                    this.verifyOrder(response.data.data.order_id)

                }
                return response.data;

            } catch (error) {
                console.log(error);
            }
        },

    }
})