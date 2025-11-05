<template>
  <v-card flat color="#203E40" >
    <v-row align="center" justify="space-between" style="margin: 10px">
      <v-col cols="12" md="6">
        <h1 class="form-label">نام خانوادگی</h1>
        <v-text-field
            v-model="formData.lastName"
            dir="rtl"
            color="#31BB80"
            density="compact"
            placeholder="نام خانوادگی خود را وارد کنید"
            prepend-inner-icon="mdi-account-outline"
            variant="outlined"
        />
      </v-col>

      <v-col cols="12" md="6">
        <h1 class="form-label">نام</h1>
        <v-text-field
            v-model="formData.firstName"
            dir="rtl"
            color="#31BB80"
            density="compact"
            placeholder="نام خود را وارد کنید"
            prepend-inner-icon="mdi-account-outline"
            variant="outlined"
        />
      </v-col>
    </v-row>

    <v-row align="center" justify="space-between" style="margin: 10px">
      <v-col cols="12" md="6">
        <h1 class="form-label">تلفن همراه</h1>
        <v-text-field
            v-model="formData.phone"
            dir="rtl"
            color="#31BB80"
            density="compact"
            placeholder="تلفن همراه خود را وارد کنید"
            prepend-inner-icon="mdi-phone-outline"
            variant="outlined"
        />
      </v-col>

      <v-col cols="12" md="6">
        <h1 class="form-label">ایمیل</h1>
        <v-text-field
            v-model="formData.email"
            dir="rtl"
            color="#31BB80"
            density="compact"
            placeholder="ایمیل خود را وارد کنید"
            prepend-inner-icon="mdi-email-outline"
            variant="outlined"
        />
      </v-col>
    </v-row>

    <v-row justify="start" class="ma-5">
      <v-btn @click="submitForm" height="40" color="#31BB80" class="form-button">
        <h1 style="font-size: 15px">تایید</h1>
      </v-btn>
    </v-row>
  </v-card>
</template>

<script setup>
import { reactive, onMounted } from "vue";
import { useUserStore } from "../../store/profile";

const formData = reactive({
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
});

const populateFormData = async () => {
  const store = useUserStore();
  const user = await store.getUser();
  if (user) {
    formData.firstName = user.data.firstName || "";
    formData.lastName = user.data.lastName || "";
    formData.phone = user.data.phone || "";
    formData.email = user.data.email || "";
  }
};

const submitForm = async () => {
  const plainFormData = { ...formData };
  const store = useUserStore();
  await store.updateUser(plainFormData);
  await store.getUser();
};

onMounted(() => {
  populateFormData();
});
</script>

<style scoped>


.form-label {
  direction: rtl;
  font-size: 15px;
}

.form-button {
  width: 120px;
  height: 50px;
  font-size: 14px;
  text-align: center;
}
</style>
