<template>
  <v-footer color="#203E40" class="py-6 mt-5">
    <v-container>
      <v-row justify="space-between" align="start" class="footer-row">

        <v-col cols="12" md="4" class="text-center mb-4">
          <img src="assets/img/mystoo.png" alt="Mysto Logo" height="40" />
        </v-col>

        <v-col cols="12" md="8" class="footer-details d-flex justify-center">
          <div class="footer-content-wrapper d-flex justify-between w-100">

            <div class="footer-section text-center text-md-end">
              <h4 class="text-white pb-3">صفحات</h4>
              <v-list-item v-for="link in links" :key="link.text">
                <p class="text-white">{{ link.text }}</p>
              </v-list-item>
            </div>


            <div class="footer-section text-center text-md-end pb-5">
              <h4 class="text-white pb-3">تماس با ما</h4>
              <p class="text-white pb-3">آدرس: تهران</p>
              <p class="text-white pb-3">تلفن: 021-12345678</p>
              <p class="text-white pb-5">ایمیل: info@mysto.com</p>
            </div>
          </div>
        </v-col>
      </v-row>


      <v-row justify="center" class="mt-4 text-center">
        <p class="mt-2 text-white design-credit" style="font-size: 15px">
          {{ new Date().getFullYear() }} — طراحی توسط تیم میستو
        </p>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script setup>
import { ref } from 'vue';

const links = ref([
  { text: 'خانه', link: '/home' },
  { text: 'درباره ما', link: '/about' },
  { text: 'تماس با ما', link: '/contact' },
]);
</script>

<style scoped>
.footer-row {
  text-align: center;
}

.footer-details {
  gap: 20px;
}

.footer-content-wrapper {
  text-align: center;
  gap: 20px;
}

.footer-section {
  flex: 1;
  min-width: 150px;
}

.design-credit {
  margin-top: 20px;
}

@media (max-width: 768px) {
  .footer-details {
    padding-bottom: 50px;
    justify-content: space-between;
  }

  .footer-content-wrapper {
    flex-direction: row;
    justify-content: space-between;
  }

  .footer-section {
    text-align: center;
    min-width: unset;
  }
}
</style>
