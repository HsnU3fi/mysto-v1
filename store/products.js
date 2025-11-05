import {defineStore} from 'pinia'
import axios from 'axios';


export const useCategoryStore = defineStore('CategoryStore', {

    actions: {
        async getCategory() {
            try {
                const response = await axios.get('/product-category/');
                return response.data;
            } catch (err) {
                console.log(err);
            }
        },


    }
});

export const useBoxStore = defineStore('BoxStore', {

    actions: {
        async getBox() {
            try {
                const response = await axios.get('/box/');
                return response.data;
            } catch (err) {
                console.log(err);
            }
        },
    }
});