<template>
  <BaseLayout>
    <v-container fluid class="pa-10">

      <v-row class="mt-10 pt-10" justify="center" align="center">
        <v-card height="40" width="200" elevation="10" variant="outline" class="custom-card">
          <v-row justify="center" align="center">
            <h1 class="card-title">سبد خرید</h1>
          </v-row>
        </v-card>
      </v-row>

      <v-row justify="center" align="start">
        <v-col cols="12" md="3" class="cart-summary">
          <v-card height="300" color="#203E40" class="bordered-card">
            <v-row class="ma-8" justify="space-between">
              <h1 style="font-size: 2vh">{{ totalItems }}</h1>
              <h1 style="font-size: 2vh">تعداد کالا</h1>
            </v-row>
            <v-row class="ma-8" justify="space-between">
              <h1 style="font-size: 2vh">{{ formattedTotalPrice }}</h1>
              <h1 style="font-size: 2vh">جمع سبد خرید</h1>
            </v-row>
            <v-row justify="center" style="margin-top: 50px">
              <v-btn
                  href="/checkout/shipping"
                  class="ma-5"
                  rounded="lg"
                  color="#31BB80"
                  height="60"
                  width="250"
              >
                <h1 style="font-size: 18px">تایید و تکمیل سفارش</h1>
              </v-btn>
            </v-row>
          </v-card>
        </v-col>

        <v-col cols="12" md="9" class="order-list">
          <v-card color="#203E40" class="bordered-card">
            <h1 dir="rtl" style="font-size: 2vh" class="ma-5">لیست سبد خرید شما</h1>
            <v-row
                v-for="(item, index) in listAddCart"
                :key="index"
                class="ma-5"
                align="center"
            >
              <v-divider color="#31BB80"/>
              <v-col cols="12">
                <v-container>
                  <v-row justify="space-between" align="center">
                    <v-icon
                        class="delete-icon"
                        @click="removeFromCart(index)"
                    >
                      mdi-delete
                    </v-icon>
                    <h1 style="font-size: 2vh" dir="rtl"> {{ item.price.toLocaleString()}} ریال</h1>
                    <h1 style="font-size: 2vh" dir="rtl">باکس {{ item.name }}</h1>
                  </v-row>
                </v-container>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </BaseLayout>
  <Footer/>
</template>

<script setup>
// definePageMeta({
//   middleware: 'auth',
// });

import {onMounted, ref, computed} from "vue";

const listAddCart = ref([]);
const totalItems = ref(0);
const totalPrice = ref(0);

const calculateTotals = () => {
  totalItems.value = listAddCart.value.length;
  let totalPrice1 = 0;
  for (const item of listAddCart.value) {
    console.log(listAddCart)
    const price = parseInt(item.price, 10);
    console.log(price)
    if (!isNaN(price)) {
      totalPrice1 += price;
      console.log(totalPrice1)

    }
  }
  totalPrice.value = totalPrice1;
  console.log(totalPrice.value)
};

const removeFromCart = (index) => {
  listAddCart.value.splice(index, 1);
  localStorage.setItem("addCart", JSON.stringify(listAddCart.value));
  calculateTotals();
};

onMounted(() => {
  const storedCart = localStorage.getItem("addCart");
  if (storedCart) {
    listAddCart.value = JSON.parse(storedCart);
    calculateTotals();
  }
});

const formattedTotalPrice = computed(() => {
  return totalPrice.value.toLocaleString();
});
</script>

<style scoped>
.mt-10 {
  margin-top: 50px;
}

.custom-card {
  border: 1px solid #31bb80;
  padding-top: 10px;
  border-radius: 30px;
}

.card-title {
  font-size: 25px;
  background: -webkit-linear-gradient(#fff, #31bb80);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.bordered-card {
  border: 3px solid #31bb80;
}

.delete-icon {
  cursor: pointer;
  font-size: 24px;
  margin-left: 10px;
}

@media (max-width: 960px) {
  .order-list {
    order: 1;
  }

  .cart-summary {
    order: 2;
  }
}
</style>
