<template>
<!--  <div class="wrapper">-->
  <BaseLayout class="background" >
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>
    <div class="bgi"></div>

    <v-row align="center" justify="center" style="margin-top: 200px">
      <v-col>
        <v-row justify="center" align="center">
<!--          <img height="300"  width="350" src="assets/img/catbox.gif">-->
        </v-row>
        <v-row justify="center" align="center">
          <img height="30" width="150" src="assets/img/mystoo.png">

<!--          <h1 style="color: #fff;font-size: 23px;font-weight: bold">Mysto</h1>-->
        </v-row>
      </v-col>
    </v-row>

  </BaseLayout>
<!--  </div>-->
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

const splash = () => {
  setTimeout(() => {
    // router.push("/home")
  }, 3000);
}
 splash()
</script>

<style>
.bg {
  background-color: #282828;
}

</style>