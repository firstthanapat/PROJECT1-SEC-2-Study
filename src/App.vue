<script setup>
import { ref } from 'vue'
import { Page } from './consts/page';
let backgroundImage = "https://files.oaiusercontent.com/file-CydZExCnH5gAPPPCk376q1?se=2025-01-24T08%3A12%3A18Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3Dbd5d3508-d4f9-43bf-b8a1-50802fe42a91.webp&sig=ryG2/uVO8i9YsixcdvYfMN335zGnPs2WNW7mLSI5WHo%3D"
let page = ref(Page.Home)

let tutorailOpen = ref(false)

</script>

<template>
  <div>
    <div v-if="page === Page.Home" class="h-screen w-screen overflow-hidden bg-cover bg-center my-text relative "
      :style="{ backgroundImage: `url('${backgroundImage}')` }">
      <div class="flex flex-col items-center text-white my-8">
        <p class="text-8xl font-bold tracking-wide">Crossword Puzzle</p>
      </div>
      <div class="flex flex-col items-center justify-center h-full text-white">
        <button href=""
          class="text-6xl font-bold bg-red-500 opacity-75 text-black py-4 px-6 rounded-md my-20 shadow-xl hover:bg-green-600 transition-tranfrom duration-500 hover:scale-125 hover:-translate-y-4"
          @click="page = Page.Play">
          Play
        </button>
        <button
          class="text-5xl font-bold bg-green-600 opacity-75 text-black py-4 px-9 rounded-md shadow-xl hover:bg-red-500 transition-tranfrom duration-500 hover:scale-125 cursor-pointer"
          @click="tutorailOpen = true">
          TUTORIAL
        </button>
      </div>
      <div v-if="tutorailOpen === true" class="absolute  top-30 left-90 ">
        <div class="flex justify-center h-full items-center">
          <div class="relative text-center bg-white bg-opacity-75 py-10 rounded-lg px-16 shadow-lg w-300 h-180">
            <img @click="tutorailOpen = false" src="./assets/images/close.png" alt="close"
              class="w-8 absolute top-2 right-2 cursor-pointer ">
          </div>
        </div>
      </div>
    </div>

    <div v-if="page === Page.Play" class="h-screen w-screen overflow-hidden bg-cover bg-center my-text"
      :style="{ backgroundImage: `url('${backgroundImage}')` }">
      <div class="flex">
      </div>
    </div>

    <div v-if="page === Page.Tutorial" class="h-screen w-screen overflow-hidden bg-cover bg-center my-text"
      :style="{ backgroundImage: `url('${backgroundImage}')` }">
    </div>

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
