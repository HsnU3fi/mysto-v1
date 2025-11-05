<template>
  <BaseLayout>
    <v-container fluid>
      <v-row justify="center" align="center" class="mt-10 pt-10">
        <v-card
            height="40"
            width="200"
            elevation="10"
            variant="outline"
            color="#ffffff"
            style="border: 1px solid #31BB80; padding-top: 10px; border-radius: 30px"
        >
          <v-row justify="center" align="center">
            <h1
                class="text-white"
                style="
                font-size: 25px;
                background: -webkit-linear-gradient(#FFF, #31BB80);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
              "
            >
              سوالات متداول
            </h1>
          </v-row>
        </v-card>
      </v-row>

      <v-row justify="center" align="center" class="mt-10">
        <v-col cols="12" md="8">
          <v-expansion-panels
              class="mb-6"
              color="#203E40"
              variant="Popout"
          >
            <v-expansion-panel>
              <v-expansion-panel-title expand-icon="mdi-menu-down" class="rtl-text">
                میستری باکس چیست؟
              </v-expansion-panel-title>
              <v-expansion-panel-text class="answer-text">
                میستری باکس یک جعبه شگفت‌انگیز است که محتوای آن قبل از باز کردن مشخص نیست. این جعبه‌ها می‌توانند شامل آیتم‌های
                جذاب مانند لوازم آرایشی، تکنولوژی، گیمینگ، اکشن فیگور و... باشند.
              </v-expansion-panel-text>
            </v-expansion-panel>

            <v-expansion-panel>
              <v-expansion-panel-title expand-icon="mdi-menu-down" class="rtl-text">
                آیا محتوای جعبه‌ها ارزش هزینه پرداختی را دارند؟
              </v-expansion-panel-title>
              <v-expansion-panel-text class="answer-text">
                بله، تمامی میستو باکس‌ها به نحوی طراحی شده‌اند که ارزش مجموع کالاهای داخل آن امکان دارد حتی بیشتر از قیمت پرداختی شما باشد همچنین کیفیت کالا و قیمت محصول داخل باکس را به شما تضمین می دهیم.
              </v-expansion-panel-text>
            </v-expansion-panel>

            <v-expansion-panel>
              <v-expansion-panel-title expand-icon="mdi-menu-down" class="rtl-text">
                چطور می‌توانم دسته‌بندی محصولات را انتخاب کنم؟
              </v-expansion-panel-title>
              <v-expansion-panel-text class="answer-text">
                در زمان خرید میستو باکس، می‌توانید دسته‌بندی مورد نظر خود را مانند آرایشی و بهداشتی، تکنولوژی یا گیمینگ و..
                انتخاب کنید تا جعبه مناسب برای شما ارسال شود.
              </v-expansion-panel-text>
            </v-expansion-panel>

            <v-expansion-panel>
              <v-expansion-panel-title expand-icon="mdi-menu-down" class="rtl-text">
                چه مدت زمان برای ارسال میستو باکس نیاز است؟
              </v-expansion-panel-title>
              <v-expansion-panel-text class="answer-text">
                ارسال جعبه‌های میستو معمولاً  تا ۵ روز کاری زمان می‌برد و از طریق روش‌های مطمئن به سراسر کشور ارسال
                می‌شود.
              </v-expansion-panel-text>
            </v-expansion-panel>

            <v-expansion-panel>
              <v-expansion-panel-title expand-icon="mdi-menu-down" class="rtl-text">
                آیا امکان تعویض یا بازگشت جعبه وجود دارد؟
              </v-expansion-panel-title>
              <v-expansion-panel-text class="answer-text">
                به دلیل ماهیت میستو باکس و محتوای غیرقابل پیش‌بینی آن، امکان بازگشت یا تعویض کالا وجود ندارد؛ مگر در مواردی
                که کالاها دارای ایراد یا مشکل فیزیکی باشند.
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-col>
      </v-row>
    </v-container>
  </BaseLayout>
  <Footer />
</template>

<script setup>
</script>

<style scoped>
.rtl-text {
  text-align: right;
  direction: rtl;
  font-size: 1rem;
  color: #ffffff;
}

.answer-text {
  background-color: #31BB80;
  color: #ffffff;
  padding: 10px;
  text-align: right;
  direction: rtl;
  font-size: 1rem;
  line-height: 1.6;
}
</style>
