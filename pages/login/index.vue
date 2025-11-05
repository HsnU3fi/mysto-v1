<template>
  <div class="login-page text-center d-flex align-center justify-center">
    <v-card
        style="border: 3px solid #31bb80;"
        width="380"
        height="auto"
        class="mx-auto pa-12 pb-8"
        elevation="12"
        max-width="500"
        rounded="lg"
        color="#203E40"
    >
      <v-row justify="center" align="center">
        <h1 style="margin-top: -30px;margin-bottom: 10px">ورود</h1>
      </v-row>

      <h1 dir="rtl" style="font-size: 13px;text-align: start">ایمیل</h1>
      <v-text-field
          dir="rtl"
          color="#31BB80"
          density="compact"
          placeholder="ایمیل خود را وارد کنید"
          prepend-inner-icon="mdi-email-outline"
          v-model="user.email"
          variant="outlined"
      ></v-text-field>
      <div dir="rtl" class="d-flex align-center justify-space-between">
        <h1 style="font-size: 13px">رمز</h1>
        <a
            class="text-decoration-none text-blue"
            style="font-size: 13px; font-weight: bold"
            href="/login/restpassword"
            rel="noopener noreferrer"
            target="_blank"
        >
          رمز خود را فراموش کردید؟
        </a>
      </div>

      <v-text-field
          dir="rtl"
          color="#31BB80"
          :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
          :type="visible ? 'text' : 'password'"
          density="compact"
          placeholder="رمز خود را وارد کنید"
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          v-model="user.password"
          @click:append-inner="togglePasswordVisibility"
      ></v-text-field>

      <v-btn @click="login" class="mb-8" color="#31BB80" size="large" block>
        <h1 style="font-size: 18px; font-weight: bold">ورود</h1>
      </v-btn>

      <v-card-text class="text-center">
        <a
            class="text-blue text-decoration-none"
            href="#"
            rel="noopener noreferrer"
            target="_blank"
        >
        </a>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "../../store/auth";

const user = ref({
  email: "",
  password: "",
});

const visible = ref(false);

const togglePasswordVisibility = () => {
  visible.value = !visible.value;
};

const login = async () => {
  const store = useAuthStore();
  await store.login(user.value);
};
</script>

<style scoped>
.login-page {
  height: 100vh;
  background-color: #203E40;
}


.text-blue {
  color: #31bb80;
}

.text-blue:hover {
  text-decoration: underline;
}
</style>
