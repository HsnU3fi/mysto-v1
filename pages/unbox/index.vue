<template>
  <BaseLayout>
    <v-row justify="center" align="center">
      <div class="container">
        <div class="row">
          <audio hidden="true" ref="audioPlayer" src="/assets/audio/What.mp3"></audio>
          <div class="col-12 mt-5 d-flex justify-content-center">
            <div class="box" @click="toggleOpen">
              <div class="box-body" :class="{ 'open': isOpen }">
                <img class="img" src="https://via.placeholder.com/150">
                <div class="box-lid">
                  <div class="box-bowtie"></div>
                </div>
                <!-- تصویر محتوا -->
                <img
                    v-if="isOpen"
                    class="box-content-img"
                    src="https://via.placeholder.com/300x200"
                    alt="Box Content"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </v-row>
  </BaseLayout>
  <Footer/>
</template>

<script lang="ts">
import {defineComponent, ref, onMounted} from "vue";

export default defineComponent({
  name: "CommunicateVoice",
  setup() {
    const audioPlayer = ref<HTMLAudioElement | null>(null);
    const isOpen = ref(false);

    const toggleOpen = () => {
      isOpen.value = !isOpen.value;
      if (isOpen.value && audioPlayer.value) {
        audioPlayer.value.muted = false;
        audioPlayer.value.play().catch((error) => {
          console.error("Audio playback failed:", error);
        });
      }
    };

    onMounted(() => {
      if (audioPlayer.value) {
        audioPlayer.value.play().catch(() => {
          console.log("Autoplay blocked by browser.");
        });
      }
    });

    return {
      isOpen,
      audioPlayer,
      toggleOpen,
    };
  },
});
</script>

<style scoped>
body {
  background: black;
}

.box {
  position: relative;
  max-width: 90%;
  margin: auto;
}

.box::before {
  content: "";
  height: 350px;
  width: 350px;
  position: absolute;
  z-index: -1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
}

.box-body {
  position: relative;
  height: 200px;
  width: 200px;
  margin-top: 123.3333333333px;
  background-color: #31bb80;
  border-bottom-left-radius: 5%;
  border-bottom-right-radius: 5%;
  box-shadow: 0px 4px 8px 0px rgba(0, 0, 0, 0.3);
  background: linear-gradient(#203e40, #31bb80);
}

.box-body .img {
  opacity: 0;
  transform: translateY(0%);
  transition: all 0.5s;
  margin: 0 auto;
  display: block;
}

.box-body.open {
  cursor: pointer;
  animation: box-body 1s forwards ease-in-out;
}

.box-body.open .img {
  opacity: 1;
  z-index: 0;
  transform: translateY(-157px);
}

.box-body.open .box-lid {
  animation: box-lid 1s forwards ease-in-out;
}

.box-body.open .box-bowtie::before {
  animation: box-bowtie-left 1.1s forwards ease-in-out;
}

.box-body.open .box-bowtie::after {
  animation: box-bowtie-right 1.1s forwards ease-in-out;
}

.box-body::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 50px;
  background: linear-gradient(#ffffff, #9efdab);
}

.box-lid {
  position: absolute;
  z-index: 1;
  left: 50%;
  transform: translateX(-50%);
  bottom: 90%;
  height: 40px;
  background-color: #203e40;
  height: 40px;
  width: 220px;
  border-radius: 5%;
  box-shadow: 0 8px 4px -4px rgba(0, 0, 0, 0.3);
}

.box-lid::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 50px;
  background: linear-gradient(#efebeb, #fff);
}

.box-bowtie {
  z-index: 1;
  height: 100%;
}

.box-bowtie::before,
.box-bowtie::after {
  content: "";
  width: 83.3333333333px;
  height: 83.3333333333px;
  border: 16.6666666667px solid white;
  border-radius: 50% 50% 0 50%;
  position: absolute;
  bottom: 99%;
  z-index: -1;
}

.box-bowtie::before {
  left: 50%;
  transform: translateX(-100%) skew(10deg, 10deg);
}

.box-bowtie::after {
  left: 50%;
  transform: translateX(0%) rotate(90deg) skew(10deg, 10deg);
}

@keyframes box-lid {
  0%,
  42% {
    transform: translate3d(-50%, 0%, 0) rotate(0deg);
  }
  60% {
    transform: translate3d(-85%, -230%, 0) rotate(-25deg);
  }
  90%,
  100% {
    transform: translate3d(-119%, 225%, 0) rotate(-70deg);
  }
}

@keyframes box-body {
  0% {
    transform: translate3d(0%, 0%, 0) rotate(0deg);
  }
  25% {
    transform: translate3d(0%, 25%, 0) rotate(20deg);
  }
  50% {
    transform: translate3d(0%, -15%, 0) rotate(0deg);
  }
  70% {
    transform: translate3d(0%, 0%, 0) rotate(0deg);
  }
}

.box-content-img {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translate(-50%, 100%) scale(0.5);
  opacity: 0;
  transition: transform 1s ease-in-out, opacity 0.5s ease-in-out;
  z-index: 10;
}

.box-body.open .box-content-img {
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
}

@media (max-width: 768px) {
  .box-body {
    height: 150px;
    width: 150px;
    margin-top: 80px;
  }

  .box-lid {
    width: 160px;
    height: 30px;
  }

  .box-content-img {
    width: 80%;
  }
}
</style>
