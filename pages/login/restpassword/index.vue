<template>
  <div class="login-page text-center d-flex align-center justify-center">

    <v-container fluid class="pa-10 mt-10">
      <!-- Form for Email Input -->
      <v-row v-if="!showOtpForm" justify="center" align="center">
        <v-col cols="12" md="6">
          <v-card style="border: 3px solid #31bb80;"
                  height="auto"
                  class="mx-auto pa-12 pb-8"
                  elevation="12"
                  max-width="500"
                  rounded="lg"
                  color="#203E40">
            <v-row justify="center">
              <h1 class="card-title ">بازیابی رمز</h1>
            </v-row>
            <v-form v-model="validEmailForm">
              <v-text-field
                  dir="rtl"
                  color="#31BB80"
                  density="compact"
                  variant="outlined"
                  class="mt-10"
                  v-model="email"
                  label="ایمیل خود را وارد کنید"
                  :rules="emailRules"
                  required
              />
              <v-btn @click="sendOtp" color="#31BB80" :disabled="!validEmailForm">
                ارسال کد
              </v-btn>
            </v-form>
          </v-card>
        </v-col>
      </v-row>

      <!-- Form for OTP and New Password -->
      <v-row v-if="showOtpForm" justify="center" align="center">
        <v-col cols="12" md="6">
          <v-card style="border: 3px solid #31bb80;"
                  height="auto"
                  class="mx-auto pa-12 pb-8"
                  elevation="12"
                  max-width="500"
                  rounded="lg"
                  color="#203E40">
            <v-row justify="center">
              <h1 class="card-title ">بازیابی رمز</h1>
            </v-row>
            <v-form v-model="validOtpForm">
              <v-text-field
                  class="mt-10"
                  dir="rtl"
                  color="#31BB80"
                  density="compact"
                  variant="outlined"
                  v-model="otp"
                  label="کد OTP"
                  :rules="otpRules"
                  required
              />
              <v-text-field
                  dir="rtl"
                  color="#31BB80"
                  density="compact"
                  variant="outlined"
                  v-model="newPassword"
                  label="رمز عبور جدید"
                  :rules="passwordRules"
                  type="password"
                  required
              />
              <v-btn @click="resetPassword" color="#31BB80" :disabled="!validOtpForm">
                بازیابی رمز
              </v-btn>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import {ref} from 'vue';
import {usePasswordStore} from "../../../store/auth";


// Data for the forms
const email = ref('');
const otp = ref('');
const newPassword = ref('');
const showOtpForm = ref(false);

// Validation rules for the forms
const emailRules = [
  v => !!v || 'ایمیل نمی‌تواند خالی باشد',
  v => /.+@.+\..+/.test(v) || 'لطفا یک ایمیل معتبر وارد کنید'
];

const otpRules = [
  v => !!v || 'کد OTP نمی‌تواند خالی باشد',
  v => v.length === 6 || 'کد OTP باید 6 رقم باشد'
];

const passwordRules = [
  v => !!v || 'رمز عبور نمی‌تواند خالی باشد',
  v => v.length >= 6 || 'رمز عبور باید حداقل 6 کاراکتر باشد'
];

const validEmailForm = ref(false);
const validOtpForm = ref(false);

const sendOtp = async () => {
  if (!validEmailForm.value) return;

  const store = usePasswordStore()
  await store.resetPassword(email.value)
  console.log('OTP sent to:', email.value);
  showOtpForm.value = true;
};

const resetPassword = async () => {
  if (!validOtpForm.value) return;
  const store = usePasswordStore()
  const data = {
    email: email.value,
    otp: otp.value,
    new_password: newPassword.value
  }
  await store.resetConfirm(data)
  console.log('Resetting password for:', email.value);
  console.log('OTP:', otp.value);
  console.log('New Password:', newPassword.value);
};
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

@media (max-width: 960px) {
  .order-list {
    order: 1;
  }

  .cart-summary {
    order: 2;
  }
}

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
