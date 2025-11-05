<template>
  <v-footer
      height="70"
      elevation="12"
      app
      class="footer mobile-only bg-menu"
  >
    <v-container>
      <v-row
          justify="space-around"
          align="center"
          class="pa-0 text-center"
          no-gutters
      >
        <v-col
            v-for="link in links"
            :key="link.icon"
            class="d-flex flex-column justify-center align-center flex-grow-1"
        >
          <v-btn
              :color="link.color"
              variant="icon"
              rounded="xl"
              :href="link.link"
          >
            <v-icon :size="28" color="#FFF">{{ link.icon }}</v-icon>
          </v-btn>
          <div  style="font-weight: bold" class="icon-title">{{ link.title }}</div>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script setup>
import { ref } from "vue";

const links = ref([
  { name: "profile", icon: "mdi-account", title: "حساب کاربری", color: "#31BB80",link:"/profile" },
  { name: "basket", icon: "mdi-basket", title: "سبد خرید", color: "#31BB80",link:"/checkout/cart" },
  { name: "Home", icon: "mdi-home", title: "خانه", color: "#31BB80",link:"/" },
  { name: "shop", icon: "mdi-shopping", title: "فروشگاه", color: "#31BB80",link:"/#buy" },
  { name: "Contact Us", icon: "mdi-phone", title: "تماس با ما", color: "#31BB80",link:"/contacts" },
]);
</script>

<style scoped>
.footer {
  position: fixed;
  bottom: 0;
  width: 100%;
  z-index: 100;
  padding: 5px 0;
  min-height: 60px;
}

.icon-title {
  margin-top: 3px;
  font-size: 10px;
  color: #ffffff;
  text-transform: capitalize;
  white-space: nowrap;
  text-align: center;
}

@media (min-width: 1000px) {
  .mobile-only {
    display: none !important;
  }
}
.bg-menu {
  background: rgb(32, 62, 64);
  background: linear-gradient(90deg, rgba(32, 62, 64, 1) 0%, rgba(49, 187, 128, 1) 50%, rgba(32, 62, 64, 1) 100%);
}

</style>
