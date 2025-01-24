<script setup>
import { ref } from 'vue';
import { Page } from './consts/page';
import backgroundImage from './assets/images/bg.png';

let page = ref(Page.Home);

let currentTutorialPage = ref(null);

const showTutorial = (pageNumber) => {
  currentTutorialPage.value = pageNumber;
};
const closeTutorial = () => {
  currentTutorialPage.value = null;
};

let settingShow = ref(false);
</script>

<template>
  <div>
    <div
      v-if="page === Page.Home"
      class="h-screen w-screen overflow-hidden bg-cover bg-center my-text relative"
      :style="{ backgroundImage: `url(${backgroundImage})` }"
    >
      <div class="flex flex-col items-center text-white my-8">
        <p class="text-8xl font-bold tracking-wide">Crossword Puzzle</p>
      </div>
      <div class="flex flex-col items-center justify-center h-full text-white">
        <button
          href=""
          class="text-6xl font-bold bg-red-500 opacity-75 text-black py-4 px-6 rounded-md my-20 shadow-xl hover:bg-green-600 transition-tranfrom duration-500 hover:scale-125 hover:-translate-y-4"
          @click="page = Page.Play"
        >
          Play
        </button>
        <button
          class="text-5xl font-bold bg-green-600 opacity-75 text-black py-4 px-9 rounded-md shadow-xl hover:bg-red-500 transition-tranfrom duration-500 hover:scale-125 cursor-pointer"
          @click="showTutorial(1)"
        >
          TUTORIAL
        </button>
      </div>

      <div v-if="currentTutorialPage" class="absolute top-30 left-90">
        <div class="flex justify-center h-full items-center">
          <div
            class="relative text-center bg-white bg-opacity-75 py-10 rounded-lg px-16 shadow-lg w-300 h-180"
          >
            <img
              @click="closeTutorial"
              src="./assets/icons/close.png"
              alt="close"
              class="w-8 absolute top-2 right-2 cursor-pointer"
            />
            <span>Page {{ currentTutorialPage }}</span>
            <div>
              <img
                v-if="currentTutorialPage < 4"
                @click="showTutorial(currentTutorialPage + 1)"
                src="./assets/icons/next.png"
                alt="Next"
                class="w-10 cursor-pointer"
              />
              <img
                v-if="currentTutorialPage > 1"
                @click="showTutorial(currentTutorialPage - 1)"
                src="./assets/icons/back.png"
                alt="Previous"
                class="w-10 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="page === Page.Play"
      class="h-screen w-screen overflow-hidden bg-cover bg-center my-text"
      :style="{ backgroundImage: `url('${backgroundImage}')` }"
    >
      <div class="flex justify-between">
        <div @click="page = Page.Home">
          <img src="./assets/icons/home.png" class="w-16 ml-5 mt-5" />
        </div>
        <div>
          <div>
            <img
              src="./assets/icons/setting.png"
              class="w-16 ml-5 mt-5"
              @click="settingShow = true"
            />
          </div>
        </div>
      </div>
      <div v-if="settingShow" class="fixed inset-0 flex justify-center items-center"
         style="background-color: rgba(0, 0, 0, 0.3);">
        <div class="flex justify-center h-full items-center">
          <div
            class="relative text-center bg-white py-10 px-16 rounded-lg shadow-lg w-80">
            <img
              @click="settingShow = false"
              src="./assets/icons/close.png"
              alt="close"
              class="w-8 absolute top-2 right-2 cursor-pointer hover:scale-110 transition-transform"
            />
            <div class="text-2xl font-bold text-gray-900">
              <button
                class="block w-full py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700"
                @click="settingShow = false">
                RESUME
              </button>
              
            </div>
            <div class="mt-6 text-lg text-gray-800 flex justify-between items-center">
              <span>Theme</span>
              <span class="font-bold">Christmas</span>
            </div>
            <div class="mt-6 text-lg text-gray-800 flex justify-between items-center">
              <span>Music</span>
              <span class="font-bold">Off</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="page === Page.Tutorial"
      class="h-screen w-screen overflow-hidden bg-cover bg-center my-text"
      :style="{ backgroundImage: `url('${backgroundImage}')` }"
    ></div>
  </div>
</template>

<style scoped>
.my-text {
  font-family: 'Cinzel Decorative', serif;
}

.tracking-wide {
  word-spacing: 0.2em;
}
</style>
