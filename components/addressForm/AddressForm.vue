<template>
  <v-card height="auto" flat color="#203E40">
    <v-row justify="start" class="ma-5">
      <v-btn @click="dialogVisible=true" height="60" width="150" variant="outlined" color="#31BB80">
        <h1>آدرس جدید</h1>
      </v-btn>
    </v-row>
  </v-card>

  <v-dialog v-model="dialogVisible" max-width="600" opacity="1">
    <div v-for="n in 20" :key="n" class="bgi"></div>
    <v-card rounded="lg" color="#203E40" flat class="address-dialog" elevation="12">
      <v-row justify="center" align="center">
        <h1 class="dialog-title">آدرس</h1>
      </v-row>

      <v-row>
        <v-col cols="12" md="6">
          <h1 class="form-label">استان</h1>
          <v-text-field v-model="formData.province" dir="rtl" color="#31BB80" density="compact" placeholder="استان" variant="outlined"/>
        </v-col>

        <v-col cols="12" md="6">
          <h1 class="form-label">شهر</h1>
          <v-text-field v-model="formData.city" dir="rtl" color="#31BB80" density="compact" placeholder="شهر" variant="outlined"/>
        </v-col>

        <v-col cols="12">
          <h1 class="form-label">آدرس کامل</h1>
          <v-textarea v-model="formData.address" dir="rtl" color="#31BB80" density="compact" variant="outlined"/>
        </v-col>

        <v-col cols="12" md="6">
          <h1 class="form-label">کد پستی</h1>
          <v-text-field v-model="formData.postal_code" dir="rtl" color="#31BB80" density="compact" placeholder="کد پستی" variant="outlined"/>
        </v-col>

        <v-col cols="6" md="2">
          <h1 class="form-label">پلاک</h1>
          <v-text-field v-model="formData.building_number" dir="rtl" color="#31BB80" density="compact" placeholder="پلاک" variant="outlined"/>
        </v-col>

        <v-col cols="6" md="2">
          <h1 class="form-label">واحد</h1>
          <v-text-field v-model="formData.apartment" dir="rtl" color="#31BB80" density="compact" placeholder="واحد" variant="outlined"/>
        </v-col>


        <v-col cols="6" md="2">
          <h1 class="form-label">طبقه</h1>
          <v-text-field v-model="formData.floor" dir="rtl" color="#31BB80" density="compact" placeholder="طبقه" variant="outlined"/>
        </v-col>

        <v-col cols="12" md="6">
          <h1 class="form-label">نام گیرنده</h1>
          <v-text-field v-model="formData.receiver" dir="rtl" color="#31BB80" density="compact" placeholder="نام گیرنده" variant="outlined"/>
        </v-col>

        <v-col cols="12" md="6">
          <h1 class="form-label">موبایل</h1>
          <v-text-field v-model="formData.mobile" dir="rtl" color="#31BB80" density="compact" placeholder="موبایل" variant="outlined"/>
        </v-col>

<!--        <v-col cols="12">-->
<!--          <v-checkbox v-model="formData.is_default" label="آدرس پیش‌فرض باشد" color="#31BB80"/>-->
<!--        </v-col>-->
      </v-row>
<v-card height="500" >
  <div v-if="dialogVisible" id="map" class="map-container"></div>

</v-card>


      <!-- نقشه -->

      <v-btn class="submit-btn" @click="submitAddress" color="#31BB80" size="large" block :loading="loading">
        <h1>ثبت آدرس</h1>
      </v-btn>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, reactive, watch } from "vue";
import "leaflet/dist/leaflet.css";
import { useProfileStore } from '@/store/profile';

const dialogVisible = ref(false);
const profileStore = useProfileStore();
const loading = ref(false);
const form = ref(null);
const emit = defineEmits(['submitted']);

const formData = reactive({
  user_id: 1,
  province: "",
  city: "",
  is_default: false,
  postal_code: "",
  address: " ",
  building_number: "",
  apartment: "",
  floor: "",
  receiver: "",
  mobile: "",
  latitude: "35.6788",
  longitude: "52.3456",
});

const initializeMap = async () => {
  if (typeof window !== "undefined") {
    const L = await import("leaflet");
    const map = L.map("map").setView([35.6892, 51.3890], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap",
    }).addTo(map);

    const marker = L.marker([35.6892, 51.3890], { draggable: true }).addTo(map);

    marker.on("moveend", (e) => {
      const { lat, lng } = e.target.getLatLng();
      formData.latitude = lat.toFixed(6);
      formData.longitude = lng.toFixed(6);
    });
  }
};

watch(dialogVisible, (isOpen) => {
  if (isOpen) {
    setTimeout(() => initializeMap(), 0);
  }
});

const submitAddress = async () => {
  // Basic validation
  if (!formData.province || !formData.city || !formData.address || 
      !formData.postal_code || !formData.receiver || !formData.mobile) {
    // You might want to add proper validation feedback here
    console.error('لطفا همه فیلدهای ضروری را پر کنید');
    return;
  }

  loading.value = true;
  try {
    await profileStore.addAddress({
      ...formData,
      // Convert empty strings to null for optional fields
      building_number: formData.building_number || null,
      apartment: formData.apartment || null,
      floor: formData.floor || null
    });

    // Reset form
    Object.keys(formData).forEach(key => {
      if (key !== 'latitude' && key !== 'longitude') {
        formData[key] = '';
      }
    });
    formData.is_default = false;

    // Close dialog and notify parent
    dialogVisible.value = false;
    emit('submitted');

  } catch (error) {
    console.error('Error submitting address:', error);
    // You might want to show an error message to the user
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.map-container {
  height: 100%;
  width: 100%;
  margin: 20px 0;
}

h1 {
  font-size: 18px;
}

.address-dialog {
  border: 3px solid #31bb80;
  padding: 20px;
}

.dialog-title {
  margin-bottom: 10px;
  font-size: 22px;
  text-align: center;
  color: #fff;
}

.form-label {
  direction: rtl;
  font-size: 14px;
  color: #fff;
}

.submit-btn {
  margin-top: 10px;
  font-size: 18px;
  font-weight: bold;
}

.v-checkbox {
  color: #31bb80 !important;
}
</style>
