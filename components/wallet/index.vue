<template>
  <v-container fluid>

    <v-row justify="center" align="center" class=" pa-10">

        <v-col cols="6" class="pa-5">
          <v-row justify="center" class="px-4">
            <span style="font-size: 15px; color: #fff;font-weight: bold;padding-top: 30px">موجودی کیف پول</span>
            <span style="font-size: 20px; font-weight: bold;color: white;padding: 5px" dir="rtl">1,250,000 تومان </span>


          </v-row>
          <v-row justify="center" class="px-4 mt-5">
            <v-btn
                color="#fff"
                variant="outlined"
            >
              افزایش موجودی
            </v-btn>
          </v-row>
        </v-col>


      <v-col cols="6" class="pa-5">
        <span style="font-size: 18px;color: white;padding-top: 30px">کد: GFT-1234-5678</span>
        <span style="font-size: 18px; color: #fff;padding: 5px">گیفت کارت</span>
        <v-row justify="center" class="px-4 mt-3">
          <v-btn
              color="#31BB80"
              variant="outlined"
              style="border: 1px solid #31BB80; border-radius: 10px; color: #31BB80;"
          >
            استفاده از گیفت کارت
          </v-btn>
        </v-row>
      </v-col>


    </v-row>
  </v-container>
</template>

<script>
export default {
name: "index"
}
</script>

<style scoped>

</style>