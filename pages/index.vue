<template>
  <BaseLayout>
    <!-- Hero Section with Floating Animation -->
    <div class="hero-section">
      <div class="floating-elements">
        <div class="floating-box" v-for="n in 6" :key="n" :style="{ animationDelay: n * 0.5 + 's' }"></div>
      </div>
      
      <v-container class="hero-container">
        <v-row justify="center" align="center" class="hero-content">
          <v-col cols="12" lg="6" class="hero-image-col">
            <div class="hero-image-wrapper">
              <img 
                src="../assets/img/mysto.png" 
                alt="Mysto Logo" 
                class="hero-logo animate-float"
              />
              <div class="glow-effect"></div>
            </div>
          </v-col>
          
          <v-col cols="12" lg="6" class="hero-text-col">
            <div class="hero-text-wrapper">
              <h1 class="hero-title animate-slide-in">
                میخوای سوپرایز شی؟
              </h1>
              <p class="hero-subtitle animate-slide-in" style="animation-delay: 0.3s">
                <span class="highlight">میستو</span> اینجاست تا این جعبه‌ی غافلگیرکننده و هیجان‌انگیز را برای شما
              </p>
              <p class="hero-description animate-slide-in" style="animation-delay: 0.6s">
                با محصولی باکیفیت و با ارزش و جعبه‌ای شکیل و زیبا آماده‌سازی و ارسال کند
              </p>
              
              <div class="hero-buttons animate-slide-in" style="animation-delay: 0.9s">
                <v-btn 
                  @click="scrollToSection" 
                  class="hero-btn primary-btn"
                  size="large"
                  rounded="xl"
                  elevation="8"
                >
                  <v-icon start class="mr-2">mdi-gift</v-icon>
                  شروع خرید
                </v-btn>
                <v-btn 
                  @click="scrollToAbout" 
                  class="hero-btn secondary-btn"
                  size="large"
                  rounded="xl"
                  variant="outlined"
                >
                  <v-icon start class="mr-2">mdi-information</v-icon>
                  درباره ما
                </v-btn>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </div>

    <!-- About Section with Parallax Effect -->
    <div class="about-section" ref="aboutSection">
      <v-container>
        <v-row justify="center" align="center">
          <v-card class="about-card animate-on-scroll" elevation="24">
            <v-row align="center" justify="center">
              <v-col cols="12" md="4" class="text-center">
                <div class="about-image-wrapper">
                  <img
                    src="https://mysto.storage.c2.liara.space/asset/product-image/01879bbdab4b5269dafb72441ec48f04.png"
                    alt="Mysto Box"
                    class="about-image"
                  />
                  <div class="image-glow"></div>
                </div>
              </v-col>

              <v-col cols="12" md="8">
                <div class="about-content">
                  <h2 class="about-title">
                    میستو باکس چیست؟
                  </h2>
                  <p class="about-text">
                    میستو باکس که نسخه ایرانی (میستری باکس) به صورت خلاصه شبیه به همون تخم مرغ شانسی‌هایی هست که هممون توی بچگی
                    بازش کردیم و توشون کلی جایزه بود. الانم قراره داخل این جعبه‌های شانسی یا میستو باکس‌ها با کلی لوازم خفن و
                    باحال پر بشه که شما موقع خرید نمی‌دونید چی داخلش هست و بصورت شانسی پر شده.
                  </p>
                  <p class="about-text">
                    البته شما قبل از خرید دسته‌بندی محصولات را انتخاب می‌کنید تا کمی به علایق و سلیقه شما آگاه باشیم تا با
                    توجه به اون پر بشه. میستو باکس می‌تونه یه هدیه خاص برای کسی باشه که دوسش دارین یا می‌تونه یک محتوای جدید
                    برای کانال یوتیوبتون و حتی آپاراتتون باشه.
                  </p>
                </div>
              </v-col>
            </v-row>
          </v-card>
        </v-row>
      </v-container>
    </div>

    <!-- Features Section with Hover Effects -->
    <div class="features-section">
      <v-container>
        <div class="section-header animate-on-scroll">
          <h2 class="section-title">ویژگی‌های منحصر به فرد</h2>
          <p class="section-subtitle">چرا میستو باکس را انتخاب کنید؟</p>
        </div>

        <v-row class="features-grid">
          <v-col cols="12" sm="6" md="3" v-for="(feature, index) in features" :key="index">
            <v-card 
              class="feature-card animate-on-scroll"
              :style="{ animationDelay: index * 0.2 + 's' }"
              elevation="12"
              hover
            >
              <div class="feature-icon-wrapper">
                <v-icon class="feature-icon" size="64">{{ feature.icon }}</v-icon>
              </div>
              <h3 class="feature-title">{{ feature.title }}</h3>
              <p class="feature-description">{{ feature.description }}</p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </div>

    <!-- Categories Section -->
    <div id="buy" class="categories-section">
      <Category 
        title="انتخاب دسته‌بندی" 
        description="برای خرید دسته‌بندی محصولات داخل باکس خود را انتخاب کنید"
      />
    </div>

    <!-- Social Media Section with Interactive Cards -->
    <div class="social-section">
      <v-container>
        <div class="section-header animate-on-scroll">
          <h2 class="section-title">شبکه‌های اجتماعی</h2>
          <p class="section-subtitle">ما را در شبکه‌های اجتماعی دنبال کنید</p>
        </div>

        <v-row justify="center" class="social-grid">
          <v-col cols="12" sm="6" md="4" v-for="(social, index) in socialMedia" :key="index">
            <v-card 
              class="social-card animate-on-scroll"
              :style="{ animationDelay: index * 0.2 + 's' }"
              elevation="16"
              hover
              @click="openSocialLink(social.link)"
            >
              <div class="social-icon-wrapper">
                <v-icon class="social-icon" size="48">{{ social.icon }}</v-icon>
              </div>
              <h3 class="social-title">{{ social.name }}</h3>
              <p class="social-description">{{ social.description }}</p>
              <div class="social-hover-effect"></div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </div>

    <!-- Floating Action Button -->
    <v-btn
      class="floating-action-btn"
      color="#31BB80"
      icon="mdi-arrow-up"
      size="large"
      elevation="12"
      @click="scrollToTop"
      v-show="showScrollTop"
    ></v-btn>
  </BaseLayout>
  <Footer/>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const hover = ref(false);
const showScrollTop = ref(false);
const aboutSection = ref(null);

// Features data
const features = [
  {
    icon: 'mdi-heart',
    title: 'انتخاب براساس علایق',
    description: 'میستو باکس‌های به صورتی طراحی شدن که می‌توانید با انتخاب دسته‌بندی مورد علاقتون محصولات داخل باکس خود را به صورت رندوم انتخاب کنید.'
  },
  {
    icon: 'mdi-gift',
    title: 'هدیه برای دیگران',
    description: 'میستو یکی از جدیدترین، متفاوت‌ترین و جذاب‌ترین هدایایی باشه که می‌تونی بخودت یا اطرافیانت بدی.'
  },
  {
    icon: 'mdi-package-variant',
    title: 'باکس‌های متفاوت',
    description: 'امکان سفارش باکس براساس علایق شخصی میستو باکس‌های عادی با قیمت‌های مشخص و با جوایز کاملاً شانسی.'
  },
  {
    icon: 'mdi-truck-delivery',
    title: 'ارسال به سراسر کشور',
    description: 'تمامی سفارشات با بهترین و بالاترین کیفیت بسته‌بندی آماده و از طریق راه‌های ارسالی ارسال میشه.'
  }
];

// Social media data
const socialMedia = [
  {
    icon: 'mdi-email-outline',
    name: 'ایمیل',
    description: 'با ما در ارتباط باشید',
    link: 'https://t.me/mysto'
  },
  {
    icon: 'mdi-whatsapp',
    name: 'واتساپ',
    description: 'پشتیبانی از طریق واتساپ',
    link: 'https://wa.me/mysto'
  },
  {
    icon: 'mdi-instagram',
    name: 'اینستاگرام',
    description: 'جدیدترین اخبار و محصولات',
    link: 'https://instagram.com/mysto'
  }
];

const scrollToSection = () => {
  const section = document.getElementById('buy');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
};

const scrollToAbout = () => {
  if (aboutSection.value) {
    aboutSection.value.scrollIntoView({ behavior: 'smooth' });
  }
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 500;
  
  // Handle scroll animations
  const elements = document.querySelectorAll('.animate-on-scroll');
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('visible');
    }
  });
};

const openSocialLink = (link) => {
  window.open(link, '_blank');
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  
  // Make all animate-on-scroll elements visible initially
  setTimeout(() => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(element => {
      element.classList.add('visible');
    });
  }, 100);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
/* Hero Section */
.hero-section {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.floating-elements {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.floating-box {
  position: absolute;
  width: 60px;
  height: 60px;
  background: linear-gradient(45deg, #31BB80, #4CAF50);
  border-radius: 12px;
  opacity: 0.1;
  animation: float 6s ease-in-out infinite;
}

.floating-box:nth-child(1) { top: 20%; left: 10%; }
.floating-box:nth-child(2) { top: 60%; left: 80%; }
.floating-box:nth-child(3) { top: 80%; left: 20%; }
.floating-box:nth-child(4) { top: 30%; left: 70%; }
.floating-box:nth-child(5) { top: 70%; left: 40%; }
.floating-box:nth-child(6) { top: 40%; left: 90%; }

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

.hero-container {
  position: relative;
  z-index: 2;
}

.hero-content {
  min-height: 80vh;
}

.hero-text-wrapper {
  padding: 2rem;
  text-align: right;
  direction: rtl;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #FFFFFF 0%, #31BB80 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2rem;
  line-height: 1.2;
  text-align: right;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: #FFFFFF;
  margin-bottom: 1.5rem;
  line-height: 1.6;
  text-align: right;
}

.highlight {
  color: #31BB80;
  font-weight: 700;
}

.hero-description {
  font-size: 1.2rem;
  color: #CCCCCC;
  margin-bottom: 3rem;
  line-height: 1.6;
  text-align: right;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero-btn {
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  text-transform: none;
  transition: all 0.3s ease;
}

.primary-btn {
  background: linear-gradient(135deg, #31BB80, #4CAF50);
  color: white;
}

.primary-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(49, 187, 128, 0.4);
}

.secondary-btn {
  border: 2px solid #31BB80;
  color: #31BB80;
}

.secondary-btn:hover {
  background: #31BB80;
  color: white;
  transform: translateY(-3px);
}

.hero-image-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.hero-logo {
  max-width: 80%;
  height: auto;
  filter: drop-shadow(0 0 20px rgba(49, 187, 128, 0.3));
}

.glow-effect {
  position: absolute;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(49, 187, 128, 0.1) 0%, transparent 70%);
  animation: pulse 3s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.1); }
}

/* About Section */
.about-section {
  padding: 6rem 0;
  background: #1a1a1a;
}

.about-card {
  background: linear-gradient(135deg, #31BB80 0%, #4CAF50 100%);
  border-radius: 24px;
  overflow: hidden;
  position: relative;
}

.about-image-wrapper {
  position: relative;
  padding: 2rem;
}

.about-image {
  width: 100%;
  max-width: 300px;
  height: auto;
  border-radius: 16px;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3));
}

.image-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120%;
  height: 120%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, transparent 70%);
  border-radius: 50%;
}

.about-content {
  padding: 3rem;
  color: white;
  text-align: right;
  direction: rtl;
}

.about-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 2rem;
  text-align: right;
}

.about-text {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  text-align: right;
}

/* Features Section */
.features-section {
  padding: 6rem 0;
  background: #1a1a1a;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #FFFFFF 0%, #31BB80 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
}

.section-subtitle {
  font-size: 1.2rem;
  color: #CCCCCC;
}

.features-grid {
  margin-top: 3rem;
}

.feature-card {
  background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  height: 100%;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(49, 187, 128, 0.1), transparent);
  transition: left 0.5s ease;
}

.feature-card:hover::before {
  left: 100%;
}

.feature-card:hover {
  transform: translateY(-10px);
  border-color: #31BB80;
  box-shadow: 0 20px 40px rgba(49, 187, 128, 0.2);
}

.feature-icon-wrapper {
  margin-bottom: 1.5rem;
}

.feature-icon {
  color: #31BB80;
  filter: drop-shadow(0 0 10px rgba(49, 187, 128, 0.5));
}

.feature-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 1rem;
  text-align: center;
}

.feature-description {
  font-size: 1rem;
  color: #CCCCCC;
  line-height: 1.6;
  text-align: center;
}

/* Categories Section */
.categories-section {
  padding: 6rem 0;
  background: linear-gradient(135deg, #203E40 0%, #2d4a4a 100%);
}

/* Social Section */
.social-section {
  padding: 6rem 0;
  background: #1a1a1a;
}

.social-grid {
  margin-top: 3rem;
}

.social-card {
  background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  height: 100%;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.social-card:hover {
  transform: translateY(-10px);
  border-color: #31BB80;
  box-shadow: 0 20px 40px rgba(49, 187, 128, 0.2);
}

.social-icon-wrapper {
  margin-bottom: 1.5rem;
}

.social-icon {
  color: #31BB80;
  filter: drop-shadow(0 0 10px rgba(49, 187, 128, 0.5));
}

.social-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 1rem;
  text-align: center;
}

.social-description {
  font-size: 1rem;
  color: #CCCCCC;
  line-height: 1.6;
  text-align: center;
}

.social-hover-effect {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(49, 187, 128, 0.1), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.social-card:hover .social-hover-effect {
  opacity: 1;
}

/* Floating Action Button */
.floating-action-btn {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 1000;
  transition: all 0.3s ease;
}

.floating-action-btn:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(49, 187, 128, 0.4);
}

/* Animations */
.animate-slide-in {
  animation: slideInFromLeft 1s ease-out forwards;
  opacity: 0;
  transform: translateX(-50px);
}

@keyframes slideInFromLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-on-scroll {
  opacity: 1;
  transform: translateY(0);
  transition: all 0.8s ease;
}

.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Ensure text elements are visible */
.hero-title,
.hero-subtitle,
.hero-description,
.about-title,
.about-text,
.section-title,
.section-subtitle,
.feature-title,
.feature-description,
.social-title,
.social-description {
  opacity: 1 !important;
  visibility: visible !important;
}

/* Responsive Design */
@media (max-width: 960px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .hero-description {
    font-size: 1rem;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .about-content {
    padding: 2rem;
  }
  
  .about-title {
    font-size: 2rem;
  }
}

@media (max-width: 600px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .feature-card,
  .social-card {
    padding: 1.5rem;
  }
}

/* Scroll animations */
@media (prefers-reduced-motion: no-preference) {
  .animate-on-scroll {
    opacity: 0;
    transform: translateY(50px);
    transition: all 0.8s ease;
  }
  
  .animate-on-scroll.visible {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>