<template>
  <div class="register-page text-center d-flex align-center justify-center">
    <v-card
        style="border: 3px solid #31bb80;"
        width="380"
        class="mx-auto pa-12 pb-8"
        elevation="12"
        max-width="500"
        rounded="lg"
        color="#203E40"
    >
      <v-row justify="center" align="center">
        <h1 style="margin-top: -30px;margin-bottom: 10px">ثبت نام</h1>
      </v-row>

      <h1 dir="rtl" style="font-size: 13px;text-align: start">نام و نام‌ خانوادگی</h1>
      <v-text-field
          dir="rtl"
          color="#31BB80"
          density="compact"
          placeholder="نام خود را وارد کنید"
          prepend-inner-icon="mdi-account-outline"
          v-model="user.name"
          variant="outlined"
      ></v-text-field>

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

      <h1 dir="rtl" style="font-size: 13px;text-align: start">شماره موبایل</h1>
      <v-text-field
          dir="rtl"
          color="#31BB80"
          density="compact"
          placeholder="شماره موبایل خود را وارد کنید"
          prepend-inner-icon="mdi-phone-outline"
          v-model="user.phone"
          variant="outlined"
      ></v-text-field>

      <div dir="rtl" class="d-flex align-center justify-space-between">
        <h1 style="font-size: 13px">رمز</h1>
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

      <div dir="rtl" class="d-flex align-center justify-space-between">
        <h1 style="font-size: 13px">تایید رمز</h1>
      </div>
      <v-text-field
          dir="rtl"
          color="#31BB80"
          :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
          :type="visible ? 'text' : 'password'"
          density="compact"
          placeholder="رمز خود را مجدد وارد کنید"
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          v-model="user.passwordConfirm"
          @click:append-inner="togglePasswordVisibility"
      ></v-text-field>

      <v-btn @click="registerUser" class="mb-8" color="#31BB80" size="large" block>
        <h1 style="font-size: 18px; font-weight: bold">ثبت نام</h1>
      </v-btn>
    </v-card>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "../../../store/auth";

const user = ref({
  name: "",
  email: "",
  phone: "",
  password: "",
  passwordConfirm: "",
});

const visible = ref(false);

const togglePasswordVisibility = () => {
  visible.value = !visible.value;
};

const registerUser = async () => {
  const store = useAuthStore();
  await store.registerUser(user.value);
};
</script>

<style scoped>
.register-page {
  height: 100vh;
  background-color: #203e40;
}

.text-blue {
  color: #31bb80;
}

.text-blue:hover {
  text-decoration: underline;
}
</style>
