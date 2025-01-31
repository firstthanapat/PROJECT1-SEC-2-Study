<script setup>
import { ref } from "vue";
import { Page } from "./consts";
import { GameManager } from "./utils/game-mananger";
import { Play, Book, Home, Settings } from "lucide-vue-next";

let page = ref(Page.Home);
let gameManager = ref(new GameManager());
</script>

<template>
  <div class="bg-base-200">
    <!-- Home Page  -->
    <div class="hero min-h-screen" v-if="page === Page.Home">
      <div class="hero-content text-center">
        <div>
          <div class="flex items-center gap-2 flex-wrap">
            <div
              v-for="(letter, index) in 'Study Words'"
              :key="index"
              class="bg-white text-black p-1 min-w-8 rounded mt-auto"
            >
              <p v-if="letter !== ' '">
                {{ letter }}
              </p>
            </div>
          </div>

          <div class="flex flex-col ml-auto mr-auto mt-8 max-w-32 gap-4">
            <button class="btn btn-success" @click="page = Page.Play">
              <Play :size="18" />
              Play
            </button>
            <button class="btn btn-info">
              <Book :size="18" />
              Tutorial
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Game Page  -->
    <div class="h-screen p-4" v-if="page === Page.Play">
      <!-- Nav bar -->
      <div class="flex items-center w-full">
        <button class="btn btn-square" @click="page = Page.Home">
          <Home :size="18" />
        </button>
        <p class="ml-auto">
          {{ "Level 1" }}
        </p>
        <button class="btn btn-square ml-auto">
          <Settings :size="18" />
        </button>
      </div>

      <!-- Words Table -->
      <div class="hero mt-24">
        <div class="hero-content">
          <div class="flex flex-col gap-2">
            <div
              v-for="(row, rowIndex) in gameManager.getCurrentGame().grid"
              :key="rowIndex"
              class="flex gap-2"
            >
              <div
                v-for="(cell, cellIndex) in row"
                :key="cellIndex"
                :class="['w-12 h-12 flex items-center justify-center']"
              >
                <div
                  class="bg-white text-black flex items-center justify-center w-full h-full rounded-xl"
                  v-if="cell !== ''"
                >
                  {{ cell }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
