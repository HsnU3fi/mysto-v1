<template>
  <BaseLayout>
    <v-container fluid class="pa-10">
      <v-row justify="center" align="center" class="mt-10 pt-10">
        <v-card height="40" width="200" elevation="10" variant="outline" color="#ffffff"
                style="border: 1px solid #31BB80;padding-top: 10px;border-radius: 30px ">
          <v-row justify="center" align="center">
            <h1 class="text-white" style="font-size: 25px;
  background: -webkit-linear-gradient(#FFF, #31BB80);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;">
              تماس با ما
            </h1>
          </v-row>
        </v-card>
      </v-row>

      <v-row justify="center" align="center" style=";margin-top: 35px;color: #FFFFFF">
        <h1 style="font-size: 18px;text-align: center">
          از طریق راه های ارتباطی زیر می توانید با ما در تماس باشید
        </h1>
      </v-row>
      <v-row class="mt-5 pt-5" justify="center" align="center">
        <v-col cols="12" md="6">
          <v-row justify="center" align="center">

        <v-card
            height="110"
            width="150"
            hover
            elevation="10"
            color="#203E40"
            class="max-auto animated-card ma-5 pa-5"
            rounded="lg"
        >
          <v-row justify="center" align="center">
            <img style="margin-top: 15px" height="50" src="assets/img/telegram.png">
          </v-row>
          <v-card-title dir="rtl">
            <v-row justify="center" align="center">
              <h1 style="color: #FFFFFF;font-size: 13px;margin-top: 20px">
                تلگرام
              </h1>
            </v-row>
          </v-card-title>
        </v-card>

        <v-card
            height="110"
            width="150"
            hover
            elevation="10"
            color="#203E40"
            class="max-auto animated-card ma-5 pa-5"
            rounded="lg"
        >
          <v-row justify="center" align="center">
            <img style="margin-top: 15px" height="50" src="assets/img/gmail.png">
          </v-row>
          <v-card-title dir="rtl">
            <v-row justify="center" align="center">
              <h1 style="color: #FFFFFF;font-size: 13px;margin-top: 20px">
                ایمیل
              </h1>
            </v-row>
          </v-card-title>

        </v-card>

        <v-card
            height="110"
            width="150"
            hover
            elevation="10"
            color="#203E40"
            class="max-auto animated-card ma-5 pa-5"
            rounded="lg"
        >
          <v-row justify="center" align="center">
            <img style="margin-top: 15px" height="50" src="assets/img/instagram.png">
          </v-row>
          <v-card-title dir="rtl">
            <v-row justify="center" align="center">
              <h1 style="color: #FFFFFF;font-size: 13px;margin-top: 20px">
                اینستاگرام
              </h1>
            </v-row>
          </v-card-title>
        </v-card>
      </v-row>

          <v-row dir="rtl" style="margin-top: 100px" justify="center" align="center">

            <v-col cols="12" md="12">
              <v-row justify="center" align="center">
                <h1 style="color: #FFFFFF;font-size: 18px;text-align: center">
                  شما میتوانبد اخبار و اتفاقات جدید میستو رو از اینستاگرام دنبال کنبد
                </h1>
              </v-row>
              <v-row justify="center" align="center">

                <h1 style="color: #FFFFFF;font-size: 18px;margin-top: 10px;text-align: center">
                  همچنین از طریق راه های ارتباطی پیشنهادات و انتقادات خود را با ما در میان بگذارید
                </h1>
              </v-row>

            </v-col>

          </v-row>
</v-col>

        <v-col cols="12" md="6">
          <v-card elevation="10" color="#203E40" class="pa-5" rounded="lg">
            <v-card-title>
              <h1 style="color: #FFFFFF; font-size: 2.5vh; text-align: center;">ارسال درخواست از طریق ایمیل</h1>
            </v-card-title>
            <v-card-text>
              <v-form ref="form" v-model="valid">
                <v-text-field
                    v-model="name"
                    label="نام شما"
                    outlined
                    dense
                    color="green"
                    :rules="[v => !!v || 'نام اجباری است']"
                    style="color: white;"
                ></v-text-field>

                <v-text-field
                    v-model="email"
                    label="ایمیل شما"
                    outlined
                    dense
                    color="green"
                    :rules="[v => !!v || 'ایمیل اجباری است', v => /.+@.+\..+/.test(v) || 'ایمیل معتبر وارد کنید']"
                    style="color: white;"
                ></v-text-field>

                <v-text-field
                    v-model="subject"
                    label="موضوع"
                    outlined
                    dense
                    color="green"
                    style="color: white;"
                ></v-text-field>

                <v-textarea
                    v-model="message"
                    label="متن پیام"
                    outlined
                    dense
                    color="green"
                    :rules="[v => !!v || 'پیام اجباری است']"
                    style="color: white;"
                ></v-textarea>

                <v-btn :disabled="!valid" color="#31BB80" dark block @click="submitForm">
                  ارسال پیام
                </v-btn>
              </v-form>
            </v-card-text>
          </v-card>

      </v-col>
      </v-row>
    </v-container>
  </BaseLayout>
  <Footer />
</template>

<script setup>
import { ref } from "vue";

const valid = ref(false);
const form = ref(null);
const name = ref("");
const email = ref("");
const subject = ref("");
const message = ref("");

const submitForm = () => {
  if (form.value.validate()) {
    alert("پیام با موفقیت ارسال شد!");
    console.log({ name: name.value, email: email.value, subject: subject.value, message: message.value });
    form.value.reset();
  } else {
    alert("لطفاً تمام فیلدها را به‌درستی پر کنید.");
  }
};
</script>

<style scoped>
.animated-card {
  transition: border-color 3s ease;
  border: 3px solid transparent;
  border-color: #31BB80;
}

.animated-card:hover {
  border-color: #FFF;
}
</style>
