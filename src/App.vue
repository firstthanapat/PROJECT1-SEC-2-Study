<script setup>
import { ref } from "vue";
import { Page } from "./consts";
import { GameManager } from "./utils/game-mananger";
import { Play, Book, Home, Settings, SendHorizonal } from "lucide-vue-next";

let page = ref(Page.Home);
let guessedWord = ref("");
let gameManager = ref(new GameManager());
let timeleft = ref(180)

const submitWord = () => {
  if (!gameManager.value.checkWord(guessedWord.value)) return;

  guessedWord.value = "";
};

const nextLevel = () => {
  clearInterval(interval)
  gameManager.value.nextLevel();
  resettime()
  setInterval(updatetime,1000)
};


//Timeleft
const resettime = () => {
  timeleft.value = 180
}
const updatetime = () => {
  if (timeleft.value > 0) {
    timeleft.value--
  }
}
const formattime = (Totaltime) => {
    const minutes = Math.floor(Totaltime/ 60)
    const Seconds = Totaltime % 60

    return  `${minutes.toString().padStart(2,'0')}:${Seconds.toString().padStart(2,'0')}`
}


const interval = setInterval(updatetime,1000)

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
            <button class="btn btn-success" @click= "resettime();page = Page.Play">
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
        <div class="ml-auto">
        <p>
          {{ `Level ${gameManager.getCurrentLevel() + 1}` }}
        </p>
        <p>
          {{ formattime(timeleft) }}
        </p>
      </div>
        <button class="btn btn-square ml-auto">
          <Settings :size="18" />
        </button>
      </div>

      <div>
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
                    v-if="cell !== ''"
                    :class="[
                      'flex items-center justify-center w-full h-full rounded-xl',
                      gameManager.getCurrentGame().revealedCells[rowIndex][
                        cellIndex
                      ]
                        ? 'bg-white text-black'
                        : 'bg-gray-500 text-gray-500',
                    ]"
                  >
                    {{
                      gameManager.getCurrentGame().revealedCells[rowIndex][
                        cellIndex
                      ]
                        ? cell
                        : "?"
                    }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Input for guessing words -->
        <div class="flex justify-center items-center gap-2 mt-12">
          <input
            v-model="guessedWord"
            @keyup.enter="submitWord"
            placeholder="Enter a word"
            class="input"
          />
          <button @click="submitWord" class="btn btn-info">
            <SendHorizonal :size="18" />
            Submit
          </button>
        </div>

        <div class="flex justify-center mt-24">
          <button
            @click="nextLevel"
            :class="`btn ${
              gameManager.isLevelComplete() ? 'btn-success' : 'btn-disabled'
            }`"
          >
            <SendHorizonal :size="18" />
            Next
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
