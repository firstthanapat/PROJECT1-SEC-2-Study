<script setup>
import { ref, watch } from "vue";
import { Page } from "./consts";
import { GameManager } from "./utils/game-mananger";
import {
  Play,
  Book,
  Settings,
  SendHorizonal,
  X,
  Volume2,
  VolumeOffIcon,
  ChevronDown,
  Shuffle,
  Music4Icon,
  Music3Icon,
  Palette,
  Blocks,
  Trash2,
} from "lucide-vue-next";

let page = ref(Page.Home);
let guessedWord = ref("");
let alertMessage = ref("");
let gameManager = ref(new GameManager());
let timeLeft = ref(180);
let isSettingsOpen = ref(false);
// theme
let selectedTheme = ref("dark");
// starter coin (hint)
let coin = ref(500);
//summary
let roundScores = ref(0);
let summary = ref(false);
let amountOfUsedHints = ref(0);
let amountOfWrongGuess = ref(0);
let finalScores = ref(0)
//tutorial
let OpenTutorial = ref(false)

const submitWord = () => {
  if (gameManager.value.checkWord(guessedWord.value)) {
    alertMessage.value = "Correct!";
  } else {
    alertMessage.value = "Incorrect! Try again.";
    countWrongGuess();
  }
  setTimeout(() => {
    alertMessage.value = "";
  }, 2000);
  guessedWord.value = "";
  checkLevel();
};

const addCoin = () => {
  coin.value += 150;
  console.log(`current coin: ${coin.value}`);
};

const removeCoin = () => {
  coin.value -= 200;
  console.log(`current coin: ${coin.value}`);
};
let interval;

const nextLevel = () => {
  addScore();
  resetTime();
  gameManager.value.nextLevel();
  currentLevelWord.value = gameManager.value.shuffleWord();
  // hintUsed.value = false;
  addCoin();
  console.log(gameManager.value.currentLevel);
  unlockNextLevel();
};

const cleanWord = () => {
  guessedWord.value = "";
};

//Shuffle
const currentLevelWord = ref(gameManager.value.shuffleWord());
const shuffleCurrentWord = () => {
  currentLevelWord.value = gameManager.value.shuffleWord();
};

//SelectWord
const selectChar = (char) => {
  guessedWord.value += char;
};

// Timeleft
const resetTime = () => {
  if (typeof interval !== "undefined") {
    clearInterval(interval);
  }
  timeLeft.value = 180;
  interval = setInterval(updateTime, 1000);
};

const updateTime = () => {
  if (timeLeft.value > 0) {
    timeLeft.value--;
  }
};

const formatTime = (totalTime) => {
  const minutes = Math.floor(totalTime / 60);
  const Seconds = totalTime % 60;
  return `${minutes.toString().padStart(2, "0")}:${Seconds.toString().padStart(
    2,
    "0"
  )}`;
};

//Background music
const bgmVolume = ref(100);
const audioElement = ref(null);
watch(bgmVolume, (newVolume) => {
  if (audioElement.value) {
    audioElement.value.volume = newVolume / 100;
  }
});
watch(page, (newPage) => {
  if (newPage === Page.Play) {
    bgmVolume.value = 100;
  }
});
// sound effect
const sfxMuted = ref(false);
watch(sfxMuted, (isMuted) => {
  soundEffects.forEach((sound) => {
    sound.muted = isMuted;
  });
});
const soundEffects = [];
const createSound = (src) => {
  const audio = new Audio(src);
  audio.muted = sfxMuted.value;
  soundEffects.push(audio);
  return audio;
};
const clickSound = () => createSound("/sounds/clicksound.wav").play();
const hintSound = () => createSound("/sounds/hint.mp3").play();
const shuffleSound = () => createSound("/sounds/shuffle.mp3").play();
const nextSound = () => createSound("/sounds/next.mp3").play();

//select level page
const unlockedLevels = ref([1]);
const totalLevels = 10;
const goToLevel = (level) => {
  if (unlockedLevels.value.includes(level)) {
    gameManager.value.currentLevel = level - 1;
    gameManager.value.initializeRevealedCells();
    page.value = Page.Play;
  }
};
const unlockNextLevel = () => {
  const nextLevel = gameManager.value.getCurrentLevel() + 1;
  if (!unlockedLevels.value.includes(nextLevel) && nextLevel <= totalLevels) {
    unlockedLevels.value.push(nextLevel);
  }
  console.log(`unlocklevesarry${unlockedLevels.value}`);
};

// theme
const colors = [
  { namecolor: "light" },
  { namecolor: "dark" },
  { namecolor: "valentine" },
  { namecolor: "retro" },
  { namecolor: "synthwave" },
  { namecolor: "night" },
  
];
const setTheme = (theme) => {
  selectedTheme.value = theme;
};

// // hint function
// const revealHintLetter = () => {
//   if (hintUsed.value) return; // ใช้ Hint ได้แค่ครั้งเดียว

//   const currentGame = gameManager.value.getCurrentGame();
//   const hiddenCells = [];

//   // ค้นหาตัวอักษรที่ยังไม่ถูกเปิด
//   for (let rowIndex = 0; rowIndex < currentGame.grid.length; rowIndex++) {
//     for (let cellIndex = 0; cellIndex < currentGame.grid[rowIndex].length; cellIndex++) {
//       if (
//         currentGame.grid[rowIndex][cellIndex] !== "" &&
//         currentGame.revealedCells[rowIndex] && // undefined row
//         currentGame.revealedCells[rowIndex][cellIndex] === false
//       ) {
//         hiddenCells.push({ rowIndex, cellIndex });
//       }
//     }
//   }

//   if (hiddenCells.length > 0) {
//     const randomCell = hiddenCells[Math.floor(Math.random() * hiddenCells.length)];

//     // ตรวจสอบก่อนเรียก revealCell
//     if (
//       currentGame.revealedCells[randomCell.rowIndex] &&
//       currentGame.revealedCells[randomCell.rowIndex][randomCell.cellIndex] !== undefined
//     ) {
//       gameManager.value.revealCell(randomCell.rowIndex, randomCell.cellIndex);
//       hintUsed.value = true;
//     } else {
//       console.error("Error: Trying to reveal an invalid cell");
//     }
//   }
// };

// Hint Function
const revealHintLetter = () => {
  const game = gameManager.value.getCurrentGame();
  const unrevealedCells = [];

  // ค้นหาตัวอักษรที่ยังไม่ถูกเปิด
  for (let row = 0; row < game.grid.length; row++) {
    for (let col = 0; col < game.grid[row].length; col++) {
      if (game.grid[row][col] !== "" && !game.revealedCells[row][col]) {
        unrevealedCells.push({ row, col });
      }
    }
  }

  // ถ้ามีตัวอักษรที่ยังไม่ถูกเปิด ให้สุ่ม 1 ตัวอักษรขึ้นมา
  if (unrevealedCells.length > 0) {
    const randomCell =
      unrevealedCells[Math.floor(Math.random() * unrevealedCells.length)];
    gameManager.value.revealCell(randomCell.row, randomCell.col);
    removeCoin();
    countOfUsedHints();
  }
};

// summary page function
const checkLevel = () => {
  if (
    gameManager.value.currentLevel === gameManager.value.levels.length - 1 &&
    gameManager.value.isLevelComplete()
  ) {
    addScore();
    calculateScores();
    summary.value = true;
  }
};
const handleHint = () => {
  if (
    gameManager.value.currentLevel === gameManager.value.levels.length - 1 &&
    gameManager.value.isLevelComplete()
  ) {
    addScore();
    calculateScores();
    summary.value = true;
  }
};
const countWrongGuess = () => {
  if (!gameManager.value.checkWord(guessedWord.value)) {
    amountOfWrongGuess.value = amountOfWrongGuess.value + 1;
    console.log(`amountOfwronghits=${amountOfWrongGuess.value}`);
  }
};
const countOfUsedHints = () => {
  amountOfUsedHints.value = amountOfUsedHints.value + 1;
  console.log(`amountOfUsedHints=${amountOfUsedHints.value}`);
  console.log("Current Level:", gameManager.value.currentLevel);
  console.log("Unlocked Levels length:", unlockedLevels.value.length);
  console.log("Unlocked Levels: value", unlockedLevels.value);
};
const addScore = () => {
  console.log("Current Level:", gameManager.value.currentLevel);
  console.log("Unlocked Levels:", unlockedLevels.value.length);
  if (gameManager.value.currentLevel + 1 == unlockedLevels.value.length) {
    if (timeLeft.value <= 60) {
      roundScores.value = roundScores.value + 500;
    } else if (timeLeft.value <= 120) {
      roundScores.value = roundScores.value + 750;
    } else if (timeLeft.value <= 180) {
      roundScores.value = roundScores.value + 1000;
    }
  }
};
const calculateScores = () => {
    roundScores.value = roundScores.value - (amountOfWrongGuess.value * 50 + amountOfUsedHints.value * 100);
  console.log(`calculateScores=${finalScores.value}`);
};
const clearWrongGuessAndHints = () => {
  amountOfWrongGuess.value = 0
  amountOfUsedHints.value = 0
}
</script>

<template>
  <div class="bg-base-200 relative w-full" :data-theme="selectedTheme">
    <!-- Home Page -->
    <div class="hero min-h-screen w-full"  v-if="page === Page.Home">
      <div class="hero-content text-center">
        <div>
          <div class="flex items-center gap-1 flex-wrap md:gap-2">
            <div
              v-for="(letter, index) in 'Study Words'"
              :key="index"
              class="bg-white text-black p-1 min-w-6 rounded mt-auto md:min-w-7 lg:min-w-10"
            >
              <p v-if="letter !== ' '" class="text-base md:text-xl lg:text-2xl">
                {{ letter }}
              </p>
            </div>
          </div>

          <div class="flex flex-col ml-auto mr-auto mt-8 max-w-32 gap-4">
            <button
              class="btn btn-success"
              @click="
                resetTime();
                clickSound();
                page = Page.SelectLevel;
              "
            >
              <Play :size="18" />
              Play
            </button>
            <button
              class="btn btn-info"
              @click="
                clickSound();
                OpenTutorial = true
              "
            >
              <Book :size="18" />
              Tutorial
            </button>
          </div>
        </div>
      </div>
      <!-- Tutorial -->
      <div v-if="OpenTutorial" class="fixed inset-0 bg-gray-600 bg-opacity-75 flex justify-center items-center z-50"
        @click="OpenTutorial = false">
        <div class="overflow-y-scroll h-5/7 p-10 rounded-lg shadow-xl max-w-3xl w-90 relative md:h-4/5 md:p-15 md:w-full"
          :data-theme="selectedTheme" @click.stop>
          <div>
            <h2 class="text-3xl font-bold text-center mb-6">How to Play</h2>
            <button class="absolute top-5 right-5 btn btn-sm btn-circle bg-gray-400 w-10 h-10"
              :data-theme="selectedTheme" @click.stop="OpenTutorial = false">
              <X :size="18" />
            </button>
          </div>
          <img src="/src/assets/images/howtoplay1.png" class="mb-6">
          <p class="mb-6">When you start the game, you will be given randomly shuffled letters and need to arrange them
            to form the correct word according to the answer grid. If you find it difficult to create a word from the
            given letters, you can click the Shuffle button to rearrange the letters, which might help you spot a
            possible word pattern more easily.</p>
          <img src="/src/assets/images/howtoplay2.png" class="mb-6">
          <p class="mb-6">If you're still stuck, you can use a Hint to get a clue. However, using a hint will cost you
            in-game money, which you can earn by progressing through levels. As you advance, you will receive points and
            money, which can be spent to buy hints for tougher levels.</p>
          <img src="/src/assets/images/howtoplay3.png" class="mb-6">
          <p class="mb-6">Each time you complete a level, you'll earn points and additional money, and you can replay
            levels to improve your skills and accumulate rewards. Use both the shuffle and hints wisely to help you get
            through levels and solve as many word puzzles as possible! 🚀</p>
        </div>
      </div>
    </div>
    <!-- Select Level Page -->
    <div
      class="h-screen flex flex-col justify-center items-center"
      v-if="page === Page.SelectLevel"
     >
      <h1 class="text-2xl font-bold mb-6 md:text-3xl lg:text-4xl">Select Level</h1>
      <div class="grid grid-cols-5 gap-4">
        <button
          v-for="level in totalLevels"
          :key="level"
          @click="goToLevel(level)"
          :class="[
            'w-13 h-13 text-xl font-bold rounded-lg transition-all md:w-17 md:h-17 lg:w-19 lg:h-19',
            unlockedLevels.includes(level)
              ? 'bg-green-500 text-white'
              : 'bg-gray-500 text-gray-300 cursor-not-allowed',
          ]"
        >
          {{ level }}
        </button>
      </div>
      <button class="mt-8 btn btn-secondary" @click="page = Page.Home">
        Back to Home
      </button>
    </div>
    <!-- Game Page -->
    <div class="h-screen p-4 w-full" v-if="page === Page.Play">
      <!-- Background Music -->
      <audio
        ref="audioElement"
        src="sounds/background-music.mp3"
        loop
        autoplay
      ></audio>
      <!-- Nav bar -->
      <div class="flex items-center w-full">
        <button
          class="btn btn-square"
          @click="
            page = Page.SelectLevel;
            resetTime();
          "
        >
          <Blocks :size="18" />
        </button>
        <div class="flex-1 text-center">
          <p>
            {{ `Level ${gameManager.getCurrentLevel() + 1}` }}
          </p>
          <p>
            {{ formatTime(timeLeft) }}
          </p>
        </div>
        <div class="ml-auto flex items-center">
          <p class="text-lg font-bold text-yellow-500">💰 {{ coin }}</p>
        </div>

        <div class="flex flex-col ml-auto">
          <button class="btn btn-square ml-auto" @click="isSettingsOpen = true">
            <Settings :size="18" />
          </button>
        </div>
      </div>

      <!-- Settings Modal -->
      <div
        v-if="isSettingsOpen"
        class="fixed inset-0 bg-black/30 flex justify-center items-center "
       >
        <div class="bg-white p-6 rounded-lg shadow-lg w-75 relative md:w-96">
          <button
            class="absolute top-2 right-2 btn btn-sm btn-circle"
            @click="isSettingsOpen = false"
          >
            <X :size="18" />
          </button>
          <h2 class="text-xl font-bold mb-10 text-black">Settings</h2>
          <!-- Volume Control -->
          <div class="mt-4">
            <label class="text-black flex items-center gap-2">
              <Music4Icon v-if="bgmVolume > 0" :size="18" />
              <Music3Icon v-else :size="18" />
              Background Music
            </label>
            <input
              type="range"
              min="0"
              max="100"
              v-model="bgmVolume"
              class="range range-primary w-full mt-2"
            />
            <div class="flex justify-between text-xs text-gray-500 mt-1">
              <span>0%</span>
              <span>{{ bgmVolume }}%</span>
              <span>100%</span>
            </div>
          </div>
          <!-- Sound Effect Toggle Button -->
          <div class="mt-6">
            <label class="text-black flex items-center gap-2 mb-2">
              <Volume2 v-if="!sfxMuted" :size="18" />
              <VolumeOffIcon v-else :size="18" />
              Sound Effects
            </label>
            <input
              type="checkbox"
              class="toggle toggle-lg"
              :class="'bg-black'"
              :checked="!sfxMuted"
              @change="sfxMuted = !sfxMuted"
            />
          </div>
          <div class="dropdown dropdown-bottom dropdown-end mt-6">
            <label class="flex items-center gap-2 text-black mb-2">
              <Palette :size="18" />
              Change Theme
            </label>
            <div tabindex="0" role="button" class="btn m-1 w-35">
              Theme
              <ChevronDown :size="18" />
            </div>
            <ul
              tabindex="0"
              class="dropdown-content rounded-box z-[1] py-2 w-35 h-auto mr-2 mt-3 rounded-md shadow-lg "
              :data-theme="selectedTheme"
            >
              <li
                v-for="(color, index) in colors"
                class="p-2 rounded-md my-2 mx-2 pl-3 text-sm hover:bg-gray-200 cursor-pointer"
                @click="setTheme(color.namecolor)"
                :key="index"
                :class="
                  (selectedTheme === 'light' ? 'text-black' : '',
                  selectedTheme === 'dark' ? 'text-white' : '',
                  selectedTheme === 'retro' ? 'text-black' : '')
                "
              >
                <div class="flex justify-between items-center">
                  <p class="">{{ color.namecolor }}</p>
                  <p :data-theme="color.namecolor" class="w-5 h-5"></p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div >
        <!-- Words Table -->
        <div class="hero mt-10  md:ml-10 lg:ml-10 md:mt-15">
          <div class="hero-content">
            <div class="flex flex-col gap-2 md:min-w-[290px] md:min-h-[290px]  lg:min-w-[350px] lg:min-h-[350px] ">
              <div
                v-for="(row, rowIndex) in gameManager.getCurrentGame().grid"
                :key="rowIndex"
                class="flex gap-2"
              >
                <div
                  v-for="(cell, cellIndex) in row"
                  :key="cellIndex"
                  :class="[
                    'w-11 h-11  flex items-center justify-center flex-shrink-0 md:w-13 md:h-13 lg:w-14 lg:h-14',
                  ]"
                >
                  <div
                    v-if="cell !== ''"
                    :class="[
                      'flex items-center justify-center w-full h-full rounded-xl overflow-hidden',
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
        <div class="flex flex-col justify-center items-center gap-2 mt-12 ">
          <div class="flex md:mb-4 lg:mb-4">
            <div class="mr-14 ml-2 md:mr-18">
              <button
                @click="
                  shuffleCurrentWord();
                  shuffleSound();
                "
                class="px-3 py-2 bg-green-500 text-white cursor-pointer rounded-full bg-transparent border border-2 border-gray w-13 md:w-15 md:px-4 "
              >
                <Shuffle :data-theme="selectedTheme" ></Shuffle>
              </button>
            </div>
            <ul class="grid grid-cols-2 gap-3 flex-wrap justify-center mr-15 md:flex md:mr-20">
              <li
                v-for="(char, index) in currentLevelWord"
                :key="index"
                @click="selectChar(char)"
                class="flex justify-center items-center w-12 h-12  bg-blue-500 text-white rounded-full cursor-pointer hover:bg-blue-400 transition duration-200"
              >
                {{ char }}
              </li>
            </ul>
            <button
              @click="
                revealHintLetter();
                hintSound();
                handleHint();
              "
              :disabled="coin < 200"
              class="w-12 h-12 bg-yellow-400 text-white font-bold rounded-full flex items-center justify-center shadow-lg hover:bg-yellow-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all md:h-13 md:w-13 lg:w-13 lg:h-13"
            >
              💡 <span></span>
            </button>
          </div>
          <div
            :class="{
              'text-yellow-500': alertMessage === 'Correct!',
              'text-red-600': alertMessage === 'incorrect',
            }"
            class=" text-center text-red-600 font-semibold text-xl min-w-[30px] min-h-[30px] md:mt-4 lg:mt-4"
          >
            {{ alertMessage }}
          </div>
          <div class="flex flex-col items-center justify-center w-full  md:flex-row md:mt-10 md:ml-40">
            <input
              v-model="guessedWord"
              @keyup.enter="submitWord"
              placeholder="Enter a word"
              class="input w-70"
            />
            <div class="mt-5 md:mt-0 lg:mt-0">
            <button
              @click="
                submitWord();
                clickSound();
              "
              class="btn btn-info ml-4"
            >
              <SendHorizonal :size="18" />
              Check
            </button>
            <button
              @click="
                cleanWord();
                clickSound();
              "
              class="btn btn-error ml-4"
            >
              <Trash2 :size="18" />
              Clear
            </button>
          </div>
          </div>
        </div>

        <div class="flex justify-center  mt-8 md:mt-15">
          <button
            @click="
              nextLevel();
              nextSound();
            "
            :class="`btn ${
              gameManager.isLevelComplete() ? 'btn-success' : 'btn-disabled'
            }`"
          >
            <SendHorizonal :size="18" />
            Next
          </button>
        </div>
      </div>
      <div
        v-if="timeLeft === 0"
        class="fixed inset-0 flex items-center justify-center bg-black/70 text-white text-center"
      >
        <div class="bg-gray-800 p-10 rounded-xl shadow-lg w-[350px] md:w-[500px]">
          <h1 class="text-3xl font-bold mb-8 md:text-4xl">Time's Up!</h1>
          <div class="flex gap-6 justify-center">
            <button
              @click="
                page = Page.Home;
                gameManager.resetGame();
              "
              class="btn bg-gray-600 hover:bg-gray-700 px-8 py-4 text-base transition duration-300 ease-in-out md:text-lg"
            >
              Home
            </button>
            <button
              @click="
                gameManager.resetGame();
                resetTime();
              "
              class="btn bg-blue-600 hover:bg-blue-700 px-8 py-4 text-base transition duration-300 ease-in-out md:text-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
      <!-- summary page -->
      <div
        v-if="summary === true"
        class="fixed inset-0 bg-black/50 flex justify-center items-center"
      >
        <div
          class="bg-white p-9 rounded-lg shadow-xl w-[300px] text-center space-y-6 md:w-[500px] md:p-12"
        >
          <h2 class="text-3xl font-bold text-green-600 mb-6 md:text-4xl">
            Congratulations!
          </h2>
          <p class="text-xl text-green-500 mb-4 md:text-2xl">You completed all levels!</p>
          <div class="space-y-4">
            <p class=" text-green-500 text-lg md:text-xl">
              Final Score:
              <span class="text-yellow-500 font-semibold">{{
                roundScores
              }}</span>
            </p>
            <p class="text-base text-green-500 md:text-xl">
              Hints Used:
              <span class="text-yellow-500 font-semibold">{{
                amountOfUsedHints
              }}</span>
            </p>
            <p class="text-base text-green-500 md:text-xl">
              Wrong Guesses:
              <span class="text-yellow-500 font-semibold">{{
                amountOfWrongGuess
              }}</span>
            </p>
          </div>
          <div class="flex justify-center gap-6 mt-8">
            <button
              @click="
                page = Page.Home;
                gameManager.resetGame();clearWrongGuessAndHints();
                summary = false;
              "
              class="btn bg-gray-800 hover:bg-gray-900 text-white px-7 py-5 text-base rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 md:text-lg md:px-12"
            >
              Home
            </button>
            <button
              @click="
                gameManager.resetGame();clearWrongGuessAndHints();
                summary = false;
              "
              class="btn bg-blue-700 hover:bg-blue-800 text-white px-7 py-5 text-base rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 md:text-lg md:px-12"
            >
              Play Again
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
