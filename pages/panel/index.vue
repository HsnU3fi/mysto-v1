<template>
  <v-container>
    <v-card class="pa-5" elevation="5">
      <v-form @submit.prevent="submitForm">
        <v-text-field v-model="form.name" label="نام محصول" required></v-text-field>
        <v-text-field v-model="form.brand" label="برند" required></v-text-field>
        <v-text-field v-model="form.supplier_link" label="لینک تامین‌کننده" required></v-text-field>
        <v-text-field v-model="form.price" label="قیمت" type="number" required></v-text-field>
        <v-text-field v-model="form.discount_percentage" label="درصد تخفیف" type="number" required></v-text-field>
        <v-textarea v-model="form.description" label="توضیحات" required></v-textarea>
        <v-switch v-model="form.is_active" label="فعال باشد؟"></v-switch>
        <v-text-field v-model="form.stock" label="موجودی" type="number" required></v-text-field>
        <v-text-field v-model="form.possibility" label="احتمال" type="number" required></v-text-field>
        <v-text-field v-model="form.possibility_group" label="" type="number" required></v-text-field>
        <v-text-field v-model="form.box_id" label="box id" type="number" required></v-text-field>

        <v-btn type="submit" color="primary" class="mt-4">ارسال</v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const form = ref({
  name: "خط چشم",
  brand: "mac",
  supplier_link: "https://digikala.com",
  price: 5000000,
  discount_percentage: 10,
  description: "لورم ایپسوم متن ساختگی...",
  is_active: true,
  stock: 100000,
  possibility: 0.002,
  possibility_group: 2,
  box_id: 1,
});

const submitForm = async () => {
  try {
    const response = await axios.post('/product/', form.value, {
    });
    console.log('Response:', response.data);
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
};
</script>
