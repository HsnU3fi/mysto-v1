<template>
  <BaseLayout>
    <v-container fluid class="mt-10 pa-10">

      <v-row justify="center" align="center">
        <v-card height="40" width="200" elevation="10" variant="outline" class="custom-card">
          <v-row justify="center" align="center">
            <h1 class="card-title">ارسال سفارش</h1>
          </v-row>
        </v-card>
      </v-row>

      <v-row justify="center" align="start" class="mt-10">


        <v-col cols="12" md="3" class="payment-info">
          <v-card color="#203E40" rounded="lg" class="bordered-card">
            <h2 dir="rtl" class="ma-5" style="font-size: 2vh">اطلاعات پرداخت</h2>
            <v-divider color="#31BB80" />
            <v-row class="ma-8" justify="space-between">
              <h1 style="font-size: 2vh">{{ formattedTotalPrice }}</h1>
              <h1 style="font-size: 2vh">جمع قیمت کالاها</h1>
            </v-row>
            <v-row class="ma-8" justify="space-between">
              <h1 style="font-size: 2vh">{{ formattedShippingCost }}</h1>
              <h1 style="font-size: 2vh">هزینه ارسال</h1>
            </v-row>
            <v-row class="ma-8" justify="space-between">
              <h1 style="font-size: 2vh">{{ formattedTotalPayment }}</h1>
              <h1 style="font-size: 2vh">مبلغ قابل پرداخت</h1>
            </v-row>
            <v-row justify="center" style="margin-top: 35px">
              <v-btn @click="submitOrder" class="ma-5" rounded="lg" color="#31BB80" height="50" width="250">
                <h1 style="font-size: 18px">پرداخت</h1>
              </v-btn>
            </v-row>
          </v-card>
        </v-col>

        <v-col cols="12" md="8" class="order-list">
          <v-card color="#203E40" rounded="lg" class="bordered-card">
            <h2 dir="rtl" class="ma-5" style="font-size: 2vh">اطلاعات ارسال</h2>
            <v-divider color="#31BB80" />
            <v-row justify="space-between" align="center" class="ma-5">
              <v-btn class="ma-3" @click="showAddressForm = true" rounded="lg" color="#31BB80" height="40" width="150">
                افزودن آدرس
              </v-btn>
              <h1 style="font-size: 2vh">آدرس تحویل</h1>
            </v-row>
            <v-divider color="#31BB80" />

            <!-- Address List Section -->
            <v-row class="ma-4">
              <v-col v-for="address in addresses" :key="address.id" cols="12">
                <v-card 
                  color="#1A2F31" 
                  class="pa-4 address-card"
                  :class="{ 'selected-address': selectedAddressId === address.id }"
                  @click="selectAddress(address)"
                >
                  <v-row align="center">
                    <v-col cols="12" md="1" class="d-flex justify-center">
                      <v-radio
                        :model-value="selectedAddressId === address.id"
                        color="#31BB80"
                      />
                    </v-col>
                    <v-col cols="12" md="11">
                      <v-row>
                        <v-col cols="12" class="d-flex justify-space-between align-center">
                          <div class="d-flex align-center">
                            <h3 class="address-receiver me-2">{{ address.receiver }}</h3>
                            <v-chip v-if="address.is_default" color="#31BB80" size="small" class="ms-2">پیش‌فرض</v-chip>
                          </div>
                          <span class="address-mobile">{{ address.mobile }}</span>
                        </v-col>
                        <v-col cols="12">
                          <p class="address-text" dir="rtl">
                            {{ address.province }} - {{ address.city }} - {{ address.address }}
                            <span class="address-details">
                              (پلاک {{ address.building_number }}
                              <template v-if="address.floor">, طبقه {{ address.floor }}</template>
                              <template v-if="address.apartment">, واحد {{ address.apartment }}</template>)
                            </span>
                          </p>
                          <p class="address-postal" dir="rtl">کد پستی: {{ address.postal_code }}</p>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>

            <v-divider color="#31BB80" />
            <!-- Selected Address Display -->
            <v-row v-if="selectedAddressId" class="ma-4">
              <v-col cols="12">
                <v-card color="#1A2F31" class="pa-4">
                  <v-row>
                    <v-col cols="12" class="d-flex justify-space-between align-center">
                      <h2 class="shipping-title" style="color: #31BB80">آدرس ارسال</h2>
                      <v-btn
                        variant="text"
                        color="#31BB80"
                        @click="changeAddress"
                        size="small"
                      >
                        تغییر آدرس
                      </v-btn>
                    </v-col>
                    <v-col cols="12">
                      <template v-if="selectedAddressData">
                        <p class="address-text mb-2" dir="rtl">
                          <strong>گیرنده:</strong> {{ selectedAddressData.receiver }}
                        </p>
                        <p class="address-text mb-2" dir="rtl">
                          <strong>آدرس:</strong> {{ selectedAddressData.province }} - {{ selectedAddressData.city }} - {{ selectedAddressData.address }}
                        </p>
                        <p class="address-text mb-2" dir="rtl">
                          <strong>جزئیات:</strong> پلاک {{ selectedAddressData.building_number }}
                          <span v-if="selectedAddressData.floor">, طبقه {{ selectedAddressData.floor }}</span>
                          <span v-if="selectedAddressData.apartment">, واحد {{ selectedAddressData.apartment }}</span>
                        </p>
                        <p class="address-text mb-2" dir="rtl">
                          <strong>کد پستی:</strong> {{ selectedAddressData.postal_code }}
                        </p>
                        <p class="address-text" dir="rtl">
                          <strong>شماره تماس:</strong> {{ selectedAddressData.mobile }}
                        </p>
                      </template>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>

            <v-divider color="#31BB80" />
            <v-row class="ma-8" justify="space-between">
              <h1 style="font-size: 2vh">{{ formattedShippingCost }}</h1>
              <h1 style="font-size: 2vh">هزینه ارسال</h1>
            </v-row>
          </v-card>

          <v-card color="#203E40" rounded="lg" class="bordered-card mt-5">
            <h2 dir="rtl" class="ma-5" style="font-size: 2vh">لیست سفارشات شما</h2>
            <v-row v-for="(item, index) in listAddCart" :key="index" class="ma-5" justify="center">
              <v-divider color="#31BB80" />
              <v-col cols="12">
                <v-container>
                  <v-row justify="space-between" align="center">
                    <v-icon
                        class="delete-icon"
                        @click="removeFromCart(index)"
                    >
                      mdi-delete
                    </v-icon>
                    <h1 style="font-size: 2vh" dir="rtl"> {{ item.price.toLocaleString()}} ریال</h1>
                    <h1 style="font-size: 2vh" dir="rtl">باکس {{ item.name }}</h1>
                  </v-row>
                </v-container>
              </v-col>
            </v-row>
          </v-card>
        </v-col>


      </v-row>
    </v-container>
    <v-dialog  v-model="showAddressForm" max-width="800px">
      <v-card color="#203E40" rounded="lg">
        <v-card-title class="text-center">
          افزودن آدرس جدید
        </v-card-title>

          <v-card-text  style="width: 200px;">

            <AddressForm  @submitted="handleAddressSubmitted" />
          </v-card-text>

        </v-card>
    </v-dialog>
  </BaseLayout>
  <Footer />
</template>

<script setup>
import { onMounted, ref, computed } from "vue";
import { useProfileStore } from '@/store/profile';

const listAddCart = ref([]);
const totalItems = ref(0);
const totalPrice = ref(0);
const shippingCost = ref(25000);
definePageMeta({
  ssr: false,
});
import { reactive, watch } from "vue";
import "leaflet/dist/leaflet.css";

const showAddressForm = ref(false);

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

watch(showAddressForm, (isOpen) => {
  if (isOpen) {
    setTimeout(() => initializeMap(), 0);
  }
});

const calculateTotals = () => {
  totalItems.value = listAddCart.value.length;
  let totalPrice1 = 0;

  for (const item of listAddCart.value) {
    const price = parseInt(item.price, 10);
    if (!isNaN(price)) {
      totalPrice1 += price;
    }
  }
  totalPrice.value = totalPrice1;
};

const removeFromCart = (index) => {
  listAddCart.value.splice(index, 1);
  localStorage.setItem("addCart", JSON.stringify(listAddCart.value));
  calculateTotals();
};
onMounted(() => {
  const storedCart = localStorage.getItem("addCart");
  if (storedCart) {
    listAddCart.value = JSON.parse(storedCart);
    calculateTotals();
  }
});

const formattedTotalPrice = computed(() => {
  return totalPrice.value.toLocaleString();
});

const formattedShippingCost = computed(() => {
  return shippingCost.value.toLocaleString();
});

const formattedTotalPayment = computed(() => {
  return (totalPrice.value + shippingCost.value).toLocaleString();
});

import {usePaymentStore} from "../../../store/payment";
const store = usePaymentStore();

const selectedAddressId = ref(null);
const selectedAddressData = ref(null);

const selectAddress = (address) => {
  selectedAddressId.value = address.id;
  selectedAddressData.value = address;
  localStorage.setItem('selectedShippingAddress', address.id);
  localStorage.setItem('selectedShippingAddressData', JSON.stringify(address));
};

const loadAddresses = async () => {
  try {
    const response = await profileStore.getAddresses();
    addresses.value = response;
    
    // Try to load previously selected address
    const savedAddressId = localStorage.getItem('selectedShippingAddress');
    const savedAddressData = localStorage.getItem('selectedShippingAddressData');
    
    if (savedAddressId && savedAddressData) {
      const parsedAddress = JSON.parse(savedAddressData);
      // Verify the address still exists in the list
      if (response.find(addr => addr.id === parseInt(savedAddressId))) {
        selectedAddressId.value = parseInt(savedAddressId);
        selectedAddressData.value = parsedAddress;
      } else {
        // If saved address no longer exists, select default or first address
        selectDefaultAddress(response);
      }
    } else {
      selectDefaultAddress(response);
    }
  } catch (error) {
    console.error('Error loading addresses:', error);
  }
};

const selectDefaultAddress = (addressList) => {
  if (!addressList || addressList.length === 0) return;
  
  const defaultAddress = addressList.find(addr => addr.is_default);
  if (defaultAddress) {
    selectAddress(defaultAddress);
  } else {
    selectAddress(addressList[0]);
  }
};

const submitOrder = async () => {
  if (!selectedAddressId.value) {
    // Show error message - no address selected
    return;
  }
  
  try {
    await store.submitOrder({
      addressId: selectedAddressId.value,
      // Add any other order data you need
    });
  } catch (error) {
    console.error('Error submitting order:', error);
  }
};

const profileStore = useProfileStore();
const addresses = ref([]);

const handleAddressSubmitted = () => {
  showAddressForm.value = false;
  loadAddresses();
};

onMounted(() => {
  loadAddresses();
});

const showAddressList = ref(false);

const changeAddress = () => {
  showAddressList.value = true;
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

  .payment-info {
    order: 2;
  }
}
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

.address-card {
  border: 2px solid transparent;
  transition: all 0.3s ease;
  cursor: pointer;
  margin-bottom: 12px;
}

.address-card:hover {
  border-color: #31bb80;
  opacity: 0.9;
}

.selected-address {
  border: 2px solid #31bb80;
  background-color: #1A2F31 !important;
}

.address-receiver {
  color: #31bb80;
  font-size: 1.1rem;
  margin: 0;
}

.address-text {
  color: #ffffff;
  font-size: 0.95rem;
  margin: 8px 0;
  line-height: 1.5;
}

.address-details {
  color: #cccccc;
  font-size: 0.9rem;
}

.address-mobile {
  color: #999999;
  font-size: 0.9rem;
  direction: ltr;
}

.address-postal {
  color: #999999;
  font-size: 0.85rem;
  margin: 0;
}
</style>
