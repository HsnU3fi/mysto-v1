<template>
  <!-- Enhanced Header Section -->
  <div class="category-header">
    <div class="header-particles">
      <div class="particle" v-for="n in 8" :key="n" :style="{ animationDelay: `${n * 0.3}s` }"></div>
    </div>
    <v-container>
      <v-row justify="center" align="center" class="header-content">
        <v-col cols="12" class="text-center">
          <div class="title-wrapper">
            <div class="title-icon">
              <v-icon size="48" color="#31BB80">mdi-package-variant-closed</v-icon>
            </div>
            <h1 class="main-title">
              {{ title }}
            </h1>
            <div class="title-decoration">
              <div class="line left"></div>
              <div class="dot"></div>
              <div class="line right"></div>
            </div>
          </div>
          <p class="main-description">
            {{ description }}
          </p>
        </v-col>
      </v-row>
    </v-container>
  </div>

  <!-- Enhanced Categories Grid -->
  <div class="categories-container">
    <div class="categories-wrapper">
      <v-row justify="center" align="stretch" class="categories-grid">
        <v-col
          v-for="(category, index) in categories.data"
          :key="index"
          cols="12"
          sm="6"
          md="4"
          class="category-col"
        >
          <div class="card-container" :style="{ animationDelay: `${index * 0.1}s` }">
            <v-card
              :href="'/box/'+category.ID"
              class="category-card"
              elevation="20"
              hover
              @mouseenter="startHover(index)"
              @mouseleave="stopHover(index)"
            >
              <!-- Animated Background -->
              <div class="card-bg-animation">
                <div class="bg-circle circle-1"></div>
                <div class="bg-circle circle-2"></div>
                <div class="bg-circle circle-3"></div>
              </div>
              
              <!-- Card Content -->
              <div class="card-content">
                <!-- Floating Icon -->
                <div class="floating-icon-container">
                  <div class="icon-orb"></div>
                  <img 
                    :src="category.icon_url" 
                    :alt="category.name"
                    class="category-icon"
                  />
                  <div class="icon-ring"></div>
                </div>
                
                <!-- Category Name -->
                <h3 class="category-name">{{ category.name }}</h3>
                
                <!-- Action Button -->
                <div class="action-button">
                  <span>انتخاب</span>
                  <v-icon size="20">mdi-arrow-left</v-icon>
                </div>
              </div>
              
              <!-- Hover Effects -->
              <div class="hover-effects">
                <div class="sparkle" v-for="n in 6" :key="n" :style="{ animationDelay: `${n * 0.1}s` }"></div>
              </div>
              
              <!-- Glow Border -->
              <div class="glow-border"></div>
            </v-card>
          </div>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useCategoryStore } from "../../store/products";

const categories = ref([]);
const hoveredIndex = ref(null);

const getCategory = async () => {
  try {
    const store = useCategoryStore();
    categories.value = await store.getCategory();
  } catch (error) {
    console.error("Error fetching categories:", error);
  }
};

const startHover = (index) => {
  hoveredIndex.value = index;
};

const stopHover = () => {
  hoveredIndex.value = null;
};

onMounted(() => {
  getCategory();
});

defineProps({
  title: {
    type: String,
    default: 'انتخاب دسته‌بندی',
  },
  description: {
    type: String,
    default: 'برای خرید دسته‌بندی محصولات داخل باکس خود را انتخاب کنید',
  },
});
</script>

<style scoped>
/* Header Styles */
.category-header {
  position: relative;
  padding: 2rem 0;
  margin: 0;
  background: #1a1a1a;
  overflow: hidden;
}

.header-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 3px;
  height: 3px;
  background: #31BB80;
  border-radius: 50%;
  opacity: 0;
  animation: floatUp 4s ease-in-out infinite;
}

.particle:nth-child(1) { top: 80%; left: 10%; animation-delay: 0s; }
.particle:nth-child(2) { top: 60%; left: 20%; animation-delay: 0.5s; }
.particle:nth-child(3) { top: 40%; left: 30%; animation-delay: 1s; }
.particle:nth-child(4) { top: 20%; left: 40%; animation-delay: 1.5s; }
.particle:nth-child(5) { top: 80%; right: 10%; animation-delay: 2s; }
.particle:nth-child(6) { top: 60%; right: 20%; animation-delay: 2.5s; }
.particle:nth-child(7) { top: 40%; right: 30%; animation-delay: 3s; }
.particle:nth-child(8) { top: 20%; right: 40%; animation-delay: 3.5s; }

@keyframes floatUp {
  0% { opacity: 0; transform: translateY(20px); }
  50% { opacity: 0.8; transform: translateY(-20px); }
  100% { opacity: 0; transform: translateY(-40px); }
}

.header-content {
  position: relative;
  z-index: 2;
}

.title-wrapper {
  margin-bottom: 3rem;
}

.title-icon {
  margin-bottom: 1.5rem;
  animation: bounce 2s ease-in-out infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}

.main-title {
  font-size: 3.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #FFFFFF 0%, #31BB80 50%, #4CAF50 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2rem;
  text-shadow: 0 0 30px rgba(49, 187, 128, 0.3);
}

.title-decoration {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.line {
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, transparent, #31BB80, transparent);
  border-radius: 2px;
}

.line.left {
  transform: translateX(30px);
}

.line.right {
  transform: translateX(-30px);
}

.dot {
  width: 12px;
  height: 12px;
  background: #31BB80;
  border-radius: 50%;
  box-shadow: 0 0 20px #31BB80;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.7; }
}

.main-description {
  font-size: 1.3rem;
  color: #CCCCCC;
  line-height: 1.6;
  max-width: 700px;
  margin: 0 auto;
  font-weight: 300;
}

/* Categories Container */
.categories-container {
  padding: 2rem 0;
  margin: 0;
  background: #1a1a1a;
  position: relative;
}

.categories-container::before {
  display: none;
}

.categories-wrapper {
  position: relative;
  z-index: 2;
  padding: 0 2rem;
  margin: 0;
}

.categories-grid {
  margin: 0;
  padding: 0;
}

.category-col {
  padding: 1rem;
  margin: 0;
  animation: fadeInUp 0.8s ease-out forwards;
  opacity: 0;
  transform: translateY(30px);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Enhanced Category Cards */
.card-container {
  perspective: 1000px;
}

.category-card {
  position: relative;
  height: 350px;
  background: transparent;
  border-radius: 25px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2px solid transparent;
  transform-style: preserve-3d;
}

.category-card:hover {
  transform: translateY(-20px) rotateY(5deg);
  border-color: #31BB80;
  box-shadow: 
    0 30px 60px rgba(49, 187, 128, 0.3),
    0 0 100px rgba(49, 187, 128, 0.1);
}

/* Animated Background */
.card-bg-animation {
  display: none;
}

/* Card Content */
.card-content {
  position: relative;
  z-index: 3;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
}

/* Floating Icon */
.floating-icon-container {
  position: relative;
  margin-bottom: 2rem;
}

.icon-orb {
  display: none;
}

.category-icon {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  object-fit: cover;
  position: relative;
  z-index: 2;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5));
  transition: all 0.4s ease;
}

.category-card:hover .category-icon {
  transform: scale(1.15) rotate(5deg);
  filter: drop-shadow(0 15px 30px rgba(49, 187, 128, 0.4));
}

.icon-ring {
  display: none;
}

/* Category Name */
.category-name {
  font-size: 1.4rem;
  font-weight: 700;
  color: #FFFFFF;
  margin-bottom: 1.5rem;
  line-height: 1.3;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

/* Action Button */
.action-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  background: linear-gradient(135deg, #31BB80, #4CAF50);
  border-radius: 25px;
  color: white;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(49, 187, 128, 0.3);
}

.action-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(49, 187, 128, 0.4);
}

/* Hover Effects */
.hover-effects {
  display: none;
}

/* Glow Border */
.glow-border {
  display: none;
}

/* Responsive Design */
@media (max-width: 960px) {
  .main-title {
    font-size: 3rem;
  }
  
  .main-description {
    font-size: 1.2rem;
  }
  
  .category-card {
    height: 320px;
  }
}

@media (max-width: 600px) {
  .main-title {
    font-size: 2.5rem;
  }
  
  .main-description {
    font-size: 1.1rem;
  }
  
  .category-card {
    height: 300px;
  }
  
  .category-icon {
    width: 70px;
    height: 70px;
  }
  
  .icon-orb {
    width: 110px;
    height: 110px;
  }
  
  .icon-ring {
    width: 130px;
    height: 130px;
  }
}

/* Standard Zoom and Scaling */
.category-header,
.categories-container,
.category-card,
.card-content,
.floating-icon-container,
.category-icon,
.action-button,
.sparkle,
.particle {
  transform-origin: center center;
  zoom: 1;
  -webkit-transform: scale(1);
  -moz-transform: scale(1);
  -ms-transform: scale(1);
  transform: scale(1);
}

/* Ensure proper scaling on different devices */
@media screen and (max-width: 1200px) {
  .category-header,
  .categories-container,
  .category-card,
  .card-content,
  .floating-icon-container,
  .category-icon,
  .action-button,
  .sparkle,
  .particle {
    zoom: 1;
    -webkit-transform: scale(1);
    -moz-transform: scale(1);
    -ms-transform: scale(1);
    transform: scale(1);
  }
}

@media screen and (max-width: 768px) {
  .category-header,
  .categories-container,
  .category-card,
  .card-content,
  .floating-icon-container,
  .category-icon,
  .action-button,
  .sparkle,
  .particle {
    zoom: 1;
    -webkit-transform: scale(1);
    -moz-transform: scale(1);
    -ms-transform: scale(1);
    transform: scale(1);
  }
}
</style>
