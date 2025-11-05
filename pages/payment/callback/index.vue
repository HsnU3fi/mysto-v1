<template>
  <BaseLayout>
    <v-container fluid>
      <v-row justify="center" align="center" class="mt-10 pt-10">


      </v-row>
    </v-container>
  </BaseLayout>
  <Footer/>
</template>

<script setup>
import {usePaymentStore} from "../../../store/payment";
import {onMounted} from "vue";

const reference_code = useRoute().query.reference_code
console.log(reference_code)


const payment = async () => {
  const store = usePaymentStore();
  await store.payment(reference_code);
};
onMounted(() => {
  payment()
});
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
