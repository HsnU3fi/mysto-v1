<template>
  <BaseLayout>
    <v-container fluid class="pa-10 mt-4">

      <v-row justify="center" align="center" class="mt-10">
        <v-card height="40" width="200" elevation="10" variant="outline" class="custom-card">
          <v-row justify="center" align="center">
            <h1 class="card-title">حساب کاربری</h1>
          </v-row>
        </v-card>
      </v-row>

      <v-row justify="center" align="start" class="mt-5 ">
        <v-col
            cols="12"
            md="3"
            class="pa-1 order-1 order-md-2 "
        >
          <v-card color="#203E40" class="bordered-card mt-2">
            <v-tabs
                v-model="tab"
                color="#"
                direction="vertical"
                dir="rtl"
            >
              <v-tab height="70" dir="rtl" prepend-icon="mdi-account" value="option-1">
                <h1 class="tab-title">اطلاعات کاربری</h1>
              </v-tab>
              <!--              <v-divider color="#31BB80" class="custom-divider"/>-->
              <!--              <v-tab height="70" dir="rtl" prepend-icon="mdi-account" value="option-3">-->
              <!--                <h1 class="tab-title">کیف پول</h1>-->
              <!--              </v-tab>-->
              <v-divider color="#31BB80" class="custom-divider"/>
              <v-tab height="70" dir="rtl" prepend-icon="mdi-map-marker" value="addresses">
                <h1 class="tab-title">آدرس‌ها</h1>
              </v-tab>
              <v-divider color="#31BB80" class="custom-divider"/>
              <v-tab height="70" dir="rtl" prepend-icon="mdi-basket" value="option-4">
                <h1 class="tab-title">سفارش‌ها</h1>
              </v-tab>
              <v-divider color="#31BB80" class="custom-divider"/>
              <v-btn color="red" height="45" dir="rtl" prepend-icon="mdi-export" @click="logoutDialogVisible = true">
                <h1 class="tab-title">خروج</h1>
              </v-btn>

            </v-tabs>

          </v-card>
        </v-col>

        <v-col
            cols="12"
            md="9"
            class=" order-2 order-md-1 "
        >
          <v-card class="bordered-card no-padding-card" elevation="3">
            <v-window style="background-color: #203E40" v-model="tab">
              <v-window-item value="option-1">
                <UserForm/>
              </v-window-item>
              <v-window-item value="addresses">
                <v-container>

                  <v-row>
                    <AddressForm />

                    <!-- Address List -->
                    <v-col v-for="address in addresses" :key="address.id" cols="12">
                      <v-card color="#203E40" class="address-card pa-4">
                        <v-row>
                          <v-col cols="12" class="d-flex justify-space-between align-center">
                            <div class="d-flex align-center">
                              <h3 class="address-receiver me-2">{{ address.receiver }}</h3>
                              <v-chip v-if="address.is_default" color="#31BB80" size="small">پیش‌فرض</v-chip>
                            </div>
                            <div class="d-flex">
                              <v-btn
                                  icon="mdi-pencil"
                                  variant="text"
                                  color="#31BB80"
                                  @click="editAddress(address)"
                                  class="me-2"
                              />
                              <v-btn
                                  icon="mdi-delete"
                                  variant="text"
                                  color="error"
                                  @click="confirmDelete(address)"
                              />
                            </div>
                          </v-col>

                          <v-col cols="12">
                            <p class="address-text" dir="rtl">
                              {{ address.province }} - {{ address.city }} - {{ address.address }}
                            </p>
                            <p class="address-details" dir="rtl">
                              پلاک {{ address.building_number }}
                              <template v-if="address.floor">, طبقه {{ address.floor }}</template>
                              <template v-if="address.apartment">, واحد {{ address.apartment }}</template>
                            </p>
                            <p class="address-mobile">{{ address.mobile }}</p>
                            <p class="address-postal">کد پستی: {{ address.postal_code }}</p>
                          </v-col>
                        </v-row>
                      </v-card>
                    </v-col>
                  </v-row>

                  <!-- Edit Dialog -->
                  <v-dialog v-model="editDialog" max-width="600" opacity="1">
                    <v-card rounded="lg" color="#203E40" flat class="address-dialog" elevation="12">
                      <v-row justify="center" align="center">
                        <h1 class="dialog-title">ویرایش آدرس</h1>
                      </v-row>

                      <v-row>
                        <v-col cols="12" md="6">
                          <h1 class="form-label">استان</h1>
                          <v-text-field
                              v-model="editForm.province"
                              dir="rtl"
                              color="#31BB80"
                              density="compact"
                              placeholder="استان"
                              variant="outlined"
                          />
                        </v-col>

                        <v-col cols="12" md="6">
                          <h1 class="form-label">شهر</h1>
                          <v-text-field
                              v-model="editForm.city"
                              dir="rtl"
                              color="#31BB80"
                              density="compact"
                              placeholder="شهر"
                              variant="outlined"
                          />
                        </v-col>

                        <v-col cols="12">
                          <h1 class="form-label">آدرس کامل</h1>
                          <v-textarea
                              v-model="editForm.address"
                              dir="rtl"
                              color="#31BB80"
                              density="compact"
                              variant="outlined"
                          />
                        </v-col>

                        <v-col cols="12" md="6">
                          <h1 class="form-label">کد پستی</h1>
                          <v-text-field
                              v-model="editForm.postal_code"
                              dir="rtl"
                              color="#31BB80"
                              density="compact"
                              placeholder="کد پستی"
                              variant="outlined"
                          />
                        </v-col>

                        <v-col cols="6" md="2">
                          <h1 class="form-label">پلاک</h1>
                          <v-text-field
                              v-model="editForm.building_number"
                              dir="rtl"
                              color="#31BB80"
                              density="compact"
                              placeholder="پلاک"
                              variant="outlined"
                          />
                        </v-col>

                        <v-col cols="6" md="2">
                          <h1 class="form-label">واحد</h1>
                          <v-text-field
                              v-model="editForm.apartment"
                              dir="rtl"
                              color="#31BB80"
                              density="compact"
                              placeholder="واحد"
                              variant="outlined"
                          />
                        </v-col>

                        <v-col cols="6" md="2">
                          <h1 class="form-label">طبقه</h1>
                          <v-text-field
                              v-model="editForm.floor"
                              dir="rtl"
                              color="#31BB80"
                              density="compact"
                              placeholder="طبقه"
                              variant="outlined"
                          />
                        </v-col>

                        <v-col cols="12" md="6">
                          <h1 class="form-label">نام گیرنده</h1>
                          <v-text-field
                              v-model="editForm.receiver"
                              dir="rtl"
                              color="#31BB80"
                              density="compact"
                              placeholder="نام گیرنده"
                              variant="outlined"
                          />
                        </v-col>

                        <v-col cols="12" md="6">
                          <h1 class="form-label">موبایل</h1>
                          <v-text-field
                              v-model="editForm.mobile"
                              dir="rtl"
                              color="#31BB80"
                              density="compact"
                              placeholder="موبایل"
                              variant="outlined"
                          />
                        </v-col>

                        <v-col cols="12">
                          <v-checkbox
                              v-model="editForm.is_default"
                              label="آدرس پیش‌فرض"
                              color="#31BB80"
                          />
                        </v-col>
                      </v-row>

                      <v-btn
                          class="submit-btn"
                          @click="submitEdit"
                          color="#31BB80"
                          size="large"
                          block
                          :loading="loading"
                      >
                        <h1 style="  font-size: 18px;">ویرایش آدرس</h1>
                      </v-btn>
                    </v-card>
                  </v-dialog>

                  <!-- Delete Confirmation Dialog -->
                  <v-dialog v-model="deleteDialog" max-width="400">
                    <v-card color="#203E40">
                      <v-card-title class="text-center pa-4">
                        حذف آدرس
                      </v-card-title>
                      <v-card-text class="text-center">
                        آیا از حذف این آدرس اطمینان دارید؟
                      </v-card-text>
                      <v-card-actions class="pa-4">
                        <v-spacer/>
                        <v-btn
                            color="grey"
                            variant="text"
                            @click="deleteDialog = false"
                        >
                          انصراف
                        </v-btn>
                        <v-btn
                            color="error"
                            @click="deleteSelectedAddress"
                            :loading="loading"
                        >
                          حذف
                        </v-btn>
                      </v-card-actions>
                    </v-card>
                  </v-dialog>
                </v-container>
              </v-window-item>
              <v-window-item value="option-3">
                <Wallet/>
              </v-window-item>
              <v-window-item value="option-4">
                <OrderHistory/>
              </v-window-item>
            </v-window>
          </v-card>
        </v-col>
      </v-row>

      <v-dialog v-model="logoutDialogVisible" max-width="400" opacity="1">
        <v-card class="bordered-card" rounded="lg" height="150" max-width="550" color="#203E40">
          <v-row class="mt-5" justify="center" align="center">

            <h1 style="font-size: 2vh;">
              آیا مطمئنید می‌خواهید خارج شوید؟
            </h1>

          </v-row>
          <v-row justify="center" align="end" style="margin-bottom: 10px">

            <v-btn class="ma-2" color="#31BB80" @click="logout">بله</v-btn>
            <v-btn class="ma-2" color="red" text @click="logoutDialogVisible = false">خیر</v-btn>
          </v-row>
        </v-card>
      </v-dialog>

    </v-container>
  </BaseLayout>
</template>

<script setup>
import {ref, watch} from "vue";
import {useProfileStore} from '@/store/profile';

const tab = ref("option-1");
const logoutDialogVisible = ref(false);

// Address management
const profileStore = useProfileStore();
const addresses = ref([]);
const loading = ref(false);
const editDialog = ref(false);
const deleteDialog = ref(false);
const selectedAddress = ref(null);

const editForm = ref({
  province: '',
  city: '',
  address: '',
  postal_code: '',
  building_number: '',
  apartment: '',
  floor: '',
  receiver: '',
  mobile: '',
  is_default: false,
  latitude: '35.6788',
  longitude: '52.3456'
});

const loadAddresses = async () => {
  try {
    const response = await profileStore.getAddresses();
    addresses.value = response;
  } catch (error) {
    console.error('Error loading addresses:', error);
  }
};

const editAddress = (address) => {
  selectedAddress.value = address;
  editForm.value = {
    province: address.province || '',
    city: address.city || '',
    address: address.address || '',
    postal_code: address.postal_code || '',
    building_number: address.building_number || '',
    apartment: address.apartment || '',
    floor: address.floor || '',
    receiver: address.receiver || '',
    mobile: address.mobile || '',
    is_default: address.is_default || false,
    latitude: address.latitude || '35.6788',
    longitude: address.longitude || '52.3456'
  };
  editDialog.value = true;
};

const submitEdit = async () => {
  if (!selectedAddress.value) return;

  // Basic validation
  if (!editForm.value.province || !editForm.value.city || !editForm.value.address ||
      !editForm.value.postal_code || !editForm.value.receiver || !editForm.value.mobile) {
    // You might want to add proper validation feedback here
    console.error('لطفا همه فیلدهای ضروری را پر کنید');
    return;
  }

  loading.value = true;
  try {
    console.log('selectedAddress')
    console.log(selectedAddress)
    await profileStore.updateAddress(selectedAddress.value.ID, {
      ...editForm.value,
      // Convert empty strings to null for optional fields
      building_number: editForm.value.building_number || null,
      apartment: editForm.value.apartment || null,
      floor: editForm.value.floor || null
    });
    editDialog.value = false;
    await loadAddresses();
  } catch (error) {
    console.error('Error updating address:', error);
  } finally {
    loading.value = false;
  }
};

const confirmDelete = (address) => {
  selectedAddress.value = address;
  deleteDialog.value = true;
};

const deleteSelectedAddress = async () => {
  if (!selectedAddress.value) return;

  loading.value = true;
  try {
    await profileStore.deleteAddress(selectedAddress.value.ID);
    deleteDialog.value = false;
    await loadAddresses();
  } catch (error) {
    console.error('Error deleting address:', error);
  } finally {
    loading.value = false;
  }
};

const showAddForm = () => {
  // Implement your address form dialog here
};

// Watch for tab changes to load addresses when needed
watch(() => tab.value, (newTab) => {
  if (newTab === 'addresses') {
    loadAddresses();
  }
});

const logout = () => {
  localStorage.clear();
  logoutDialogVisible.value = false;
  window.location.href = "/";
};
</script>

<style scoped>
.mt-4 {
  margin-top: 20px;
}

.pa-1 {
  padding: 5px !important;
}

.pa-0 {
  padding: 0 !important;
}

.custom-card {
  border: 1px solid #31bb80;
  padding-top: 10px;
  border-radius: 30px;
}

.card-title {
  margin-top: 10px;
  font-size: 20px;
  background: -webkit-linear-gradient(#fff, #31bb80);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.bordered-card {
  border: 1px solid #31bb80;
}

.no-padding-card {
  padding: 0 !important;
}

.tab-title {
  font-size: 14px;
}

.custom-divider {
  border: 1px solid #31bb80;
  margin: 2px 0;
}

/* Adjustments for Mobile */
@media (max-width: 960px) {
  .pa-2 {
    padding: 10px !important;
  }

  .custom-card {
    margin-top: 10px;
    padding: 5px;
  }

  .tab-title {
    font-size: 12px;
  }

  .mt-4 {
    margin-top: 15px;
  }
}

.address-card {
  border: 2px solid #31bb80;
  margin-bottom: 16px;
}

.address-receiver {
  color: #31bb80;
  font-size: 1.1rem;
}

.address-text {
  color: #ffffff;
  font-size: 0.95rem;
  margin: 8px 0;
}

.address-details {
  color: #cccccc;
  font-size: 0.9rem;
  margin: 4px 0;
}

.address-mobile, .address-postal {
  color: #999999;
  font-size: 0.85rem;
  margin: 2px 0;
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
</style>
