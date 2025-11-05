<template>
  <v-app-bar color="#203E40" prominent height="90">
    <div class="header-content">
      <div class="button-section">
        <!-- زمانی که در حال بارگذاری نیست و کاربر لاگین کرده است -->
        <template v-if="isProfile">
          <v-btn v-if="!isMobile" style="margin-left: 20px;" size="35" href="/profile" class="ma-1" color="#31BB80" variant="outlined">
            <v-icon size="25">mdi-account</v-icon>
          </v-btn>
        </template>

        <!-- زمانی که در حال بارگذاری نیست و کاربر لاگین نکرده است -->
        <template v-if="!isLoading && !isProfile">
          <v-btn style="margin-left: 20px;" href="/login/signup" color="#31BB80" variant="elevated">
            <h1 style="font-size: 15px" class="text-white">ثبت نام</h1>
          </v-btn>
          <v-btn href="/login" style="margin-right: 50px;" class="ma-3" color="#31BB80" variant="outlined">
            <h1 style="font-size: 15px" class="text-white">ورود</h1>
          </v-btn>
        </template>

        <!-- آیکون سبد خرید -->
        <v-badge v-if="!isMobile" color="error" :content="cartItemCount" offset-y="-3" offset-x="2">
          <v-btn size="35" href="/checkout/cart" color="#31BB80" variant="outlined">
            <v-icon size="25">mdi-basket</v-icon>
          </v-btn>
        </v-badge>
      </div>

      <v-row class="d-flex align-end ma-10" no-gutters>
        <v-col cols="12" class="text-end" style="padding-right: 10px;padding-top: 30px;">
          <img src="assets/img/mystoo.png" alt="Mysto Logo" height="25" />
        </v-col>

        <v-col cols="12" class="d-flex justify-end" v-if="!isMobile">
          <v-btn
              v-for="(item, index) in listItems"
              :key="index"
              :href="item.href"
              color="white"
              style="margin-bottom: 10px;"
          >
            <span style="font-size: 15px; font-weight: bold">{{ item.title }}</span>
          </v-btn>
        </v-col>
      </v-row>
    </div>

    <v-spacer />
  </v-app-bar>
</template>


<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const isProfile = ref(false);
const listAddCart = ref([]);
const isMobile = ref(false);
const isLoading = ref(true);


const checkLoginStatus = () => {
  try {
    const token = localStorage.getItem('token');
    isProfile.value = !!token;
  } catch (error) {
    console.error("Error retrieving token:", error);
    isProfile.value = false;
  } finally {
    isLoading.value = false;
  }
};

const listItems = [
  { title: "تماس با ما", href: '/contacts' },
  { title: "درباره ما", href: '/about' },
  { title: "سوالات متداول", href: '/faq' },
  { title: "خرید", href: '/#buy' },
  { title: "خانه", href: '/' },
];

const checkScreenSize = () => {
  isMobile.value = window.innerWidth <= 600;
  console.log(isMobile.value)
};

onMounted(() => {
  isLoading.value = true;
  checkLoginStatus();

  const storedCart = localStorage.getItem('addCart');
  if (storedCart) {
    listAddCart.value = JSON.parse(storedCart);
  }

  window.addEventListener("resize", checkScreenSize);
  checkScreenSize();
});

onUnmounted(() => {
  window.removeEventListener("resize", checkScreenSize);
});

const cartItemCount = computed(() => listAddCart.value.length);
</script>
<style scoped>
@media (max-width: 600px) {
  .header-nav-items {
    display: none;
  }
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.logo-section {
  margin-left: 20px;
}

.button-section {
  margin-bottom: -30px;
  display: flex;
  align-items: center;
}

.button-section v-btn {
  margin: 0 10px;
}

.header-nav-items {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.header-nav-items v-btn {
  margin: 0 10px;
  font-size: 16px;
}
</style>
