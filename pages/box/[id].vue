<template>

  <BaseLayout>
    <v-container fluid class="pa-2">

      <v-row class="pt-15" justify="center" align="center">
        <v-col cols="12" md="6">
      
          <v-row justify="center" align="center">

            <img width="80%" src="assets/img/mysto.png">
          </v-row>

        </v-col>
        <v-col cols="12" md="6">
          <v-row justify="center" align="center">

          </v-row>

          <v-row justify="center" align="start">

            <h1 dir="rtl" style="
            font-size: 35px; background: -webkit-linear-gradient(#FFF, #31BB80);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;margin-bottom: 50px">
              میستری باکس
            </h1>
          </v-row>
        </v-col>
      </v-row>
      <v-row justify="center" align="center" :style="{ marginTop: '35px', color: '#FFFFFF' }">
        <h1 style="font-size: 18px">
          میستو باکس مدنظر خود را انتخاب کنید
        </h1>
      </v-row>


      <v-row justify="center" align="center">
        <v-card
            v-for="(item, index) in box"
            :key="index"
            height="400"
            width="350"
            hover
            elevation="10"
            color="#203E40"
            class="max-auto animated-card ma-5 pa-5"
            @mouseover="hover = true"
            @mouseleave="hover = false"
        >
          <v-row justify="center" align="center">
            <img height="180" :src="item.image" />
          </v-row>

          <v-card-title dir="rtl">
            <h1 style="color: #FFFFFF;font-size: 18px;margin-top: 15px;text-align: center;font-weight: bold">
              {{ item.name }}
            </h1>
            <h1 style="color: #FFFFFF;font-size: 13px;margin-top: 5px;text-align: center">
              {{ item.description }}
            </h1>
          </v-card-title>

          <v-card-text>
            <v-row justify="center">
              <h1 style="font-size: 18px;color: #31BB80;margin-top: 10px">
                <strong dir="ltr">ریال </strong> {{ item.price.toLocaleString() }}
              </h1>
            </v-row>
          </v-card-text>

          <v-row justify="center">
            <v-btn @click="addToCart(item)" rounded="lg" color="#31BB80" width="150" height="50"
                   style="margin-top: 30px">
              <h1 style="font-size: 15px;">افزودن به سبد</h1>
            </v-btn>
          </v-row>
        </v-card>
      </v-row>

    </v-container>
      


    <v-dialog v-model="dialogVisible" max-width="600"
              opacity="1">

      <v-card class="bordered-card" rounded="lg" height="350" max-width="550" color="#203E40">
        <v-row justify="center" align="center">
          <img style="margin-top: 10px" height="100" width="100" src="assets/img/sucess.png"/>
        </v-row>

        <v-row justify="center" align="center">

          <h1 style="font-size: 2vh;">
            باکس <strong style="color: #31BB80">{{ title }}</strong> با موفقیت <b/> به سبد خریدتان اضافه شد
          </h1>

        </v-row>
        <v-row justify="center" align="end" style="margin-bottom: 10px">

          <v-btn @click="dialogVisible=false" height="45" color="red" class="ma-3">
            <h1 style="font-size: 15px">بعدا</h1>
          </v-btn>
          <v-btn href="/checkout/cart" height="45" color="#31BB80" class="ma-3">
            <h1 style="font-size: 15px">تکمیل فرآیند خرید</h1>
          </v-btn>
        </v-row>
      </v-card>

    </v-dialog>
  </BaseLayout>
  <Footer/>

</template>
<script setup>

import {ref, onMounted} from 'vue';
import {useCategoryStore} from "../../store/products";

const dialogVisible = ref(false);
const receivedData = ref(false);
const title = ref('');
const listAddCart = ref([]);
const box = ref([]);
const params = useRoute().params


const handleDataFromChild = (data) => {
  console.log("Received data:", data);
  receivedData.value = data;
};

const addToCart = (item) => {
  title.value = item.name;

  if (!Array.isArray(listAddCart.value)) {
    listAddCart.value = [];
  }

  listAddCart.value.push(item);

  localStorage.setItem("addCart", JSON.stringify(listAddCart.value));

  dialogVisible.value = true;
};
const getBoxes = async () => {
  try {
    const store = useCategoryStore();
    const data = await store.getCategory();
    console.log(data.data)
    for (var i in data.data) {
      console.log('data[i]')
      console.log( typeof data.data[i].ID)
      console.log( typeof params.id)
      if (data.data[i].ID === parseInt(params.id)) {
        box.value = data.data[i].boxes
        console.log('saaaaaaaaaaaag')
        console.log(box.value)

      }

    }
    console.log('box.value')
    console.log(params.id)
    console.log(box.value)
  } catch (error) {
    console.error("Error fetching categories:", error);
  }
};


onMounted(() => {
  getBoxes();
  const savedCart = localStorage.getItem("addCart");

  if (savedCart) {
    try {
      listAddCart.value = JSON.parse(savedCart) || [];
    } catch (error) {
      console.error('Error parsing cart data:', error);
      listAddCart.value = [];
    }
  }
});

const hover = ref(false);
</script>

<style>
.animated-card {
  transition: border-color 3s ease;
  border: 3px solid transparent;
  border-color: #31BB80;

}

.bordered-card {
  border: 3px solid #31bb80;
}

.animated-card:hover {
  border-color: #FFF;
}

</style>