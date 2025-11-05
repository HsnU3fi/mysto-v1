<template>
  <BaseLayout>
    <v-container>
      <v-row justify="center" align="center">
        <v-col cols="12" md="6">
          <v-row justify="center" align="center">
            <img width="80%" class="mt-5 pt-5" src="assets/img/mysto.png">
          </v-row>
        </v-col>
        <v-col cols="12" md="6">
          <v-row justify="center" align="start">
            <h1 dir="rtl" style="
            font-size: 35px; background: -webkit-linear-gradient(#FFF, #31BB80);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;margin-bottom: 10px;margin-top: 50px">
              درباره ما
            </h1>
          </v-row>
        </v-col>
      </v-row>

      <v-row justify="center" align="center">
        <v-col cols="12" md="6">
          <v-row justify="center" align="center">
            <div class="hidden-xs-only">
              <img width="50%" src="assets/img/giftbox2.png">
            </div>
          </v-row>
        </v-col>

        <v-col cols="12" md="6">
          <v-card color="#203E40"
                  style="margin: 20px;border: 1px solid #31bb80;"
                  rounded="lg">
            <div class="ma-10" dir="rtl">
              <h1 style="font-size: 25px;color: #31BB80">میستری باکس چیست؟!</h1>
              <h1 style="font-size: 18px;color: #FFFFFF;margin-top: 20px; line-height: 2;">
                خرید میستری باکس همانطور که از نام آن پیداست شامل خرید یک جعبه اقلام بدون اطلاع از محتویات دقیق آن از
                قبل است. "این شبیه به یک هدیه غافلگیرکننده است. محتویات آن می تواند در زمینه‌ های لوازم آرایشی و
                بهداشتی,تکنولوژی,گیمینگ,اکشن فیگور و اسباب بازی باشد.
                چیزی که میستری باکس را متمایز می‌کند، انتظار و هیجان مرتبط با رونمایی از محتویات است، شبیه به باز کردن
                یک هدیه غافلگیرکننده.
              </h1>
              <h1 style="font-size: 18px;margin-top: 30px;color: #FFFFFF">
                <strong style="color: #31BB80;font-size: 20px ">میستو </strong>اینجاست تا این جبعه‌ی غافلگیرکننده و
                هجیان انگیز را برای شما با محصولی باکیفیت و با ارزش و جعبه‌ای شکیل و زیبا آماده سازی و ارسال کند.
              </h1>
            </div>
            <div style="height: 100px"></div>
          </v-card>
        </v-col>
      </v-row>

      <div>
        <v-row justify="center" align="center">
          <v-col cols="12" md="6">
            <v-card color="#203E40"
                    style="border: 1px solid #31bb80;margin: 20px"
                    rounded="lg">
              <div class="ma-10" dir="rtl">
                <h1 style="font-size: 25px;color: #31BB80">
                  🔥 آماده‌ای برای یک ماجراجویی هیجان‌انگیز؟ 🔥
                </h1>
                <h1 style="font-size: 18px;color: #FFFFFF;margin-top: 20px; line-height: 2;">
                  🌟 چرا میستری باکس رو دوست خواهی داشت؟
                </h1>
                <h1 style="font-size: 18px;margin-top: 10px;color: #FFFFFF">
                  همیشه هیجان: نمی‌دونی چی داخلشه تا وقتی که بازش کنی!
                </h1>
                <h1 style="font-size: 18px;margin-top: 10px;color: #FFFFFF">
                  ارزش بیشتر: احتمال بالاتر بودن ارزش کالاهای داخل جعبه بیشتر از قیمتشون!
                </h1>
                <h1 style="font-size: 18px;margin-top: 10px;color: #FFFFFF">
                  آیتم‌های اختصاصی: ممکنه چیزی تو دستت باشه یک مخصول خاص باشه!
                </h1>
                <h1 style="font-size: 18px;margin-top: 10px;color: #FFFFFF">
                  جایزه‌های ویژه: داخل برخی از جعبه‌ها، جوایز طلایی و سورپرایزهای بزرگی منتظرت هستن!
                </h1>

                <h1 style="font-size: 18px;margin-top: 30px;color: #FFFFFF">
                  خودتو به چالش بکش!
                </h1>
                <h1 style="font-size: 18px;margin-top: 10px;color: #FFFFFF">
                  <strong style="color: #31BB80;font-size: 20px">میستو</strong> تو رو صدا می‌زنه! 😎
                </h1>
              </div>
              <div style="height: 50px"></div>
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-row justify="center" align="center">
              <div class="hidden-xs-only">
                <img width="50%" src="assets/img/giftbox2.png">
              </div>
            </v-row>
          </v-col>
        </v-row>
        <div style="height: 100px"></div>
      </div>
    </v-container>
  </BaseLayout>
  <Footer />
</template>

<script setup>
</script>

<style scoped>
.hidden-xs-only {
  display: none;
}

@media (min-width: 600px) {
  .hidden-xs-only {
    display: block;
  }
}
</style>
