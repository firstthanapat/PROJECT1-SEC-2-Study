export class GameManager {
  levels = [
    {
      grid: [
        ["", "", "", ""],
        ["D", "O", "G", ""],
        ["", "W", "", ""],
        ["", "L", "", ""],
      ],
      revealedCells: [
        [0, 0],
      ],
      word: ['D','W','O','G','L'],
    },
    {
      grid: [
        ["", "C", "A", "T", ""],
        ["", "", "N", "", ""],
        ["", "", "T", "E", "N"],
        ["", "", "", "G", ""],
        ["", "", "", "G", ""],
      ],
      revealedCells: [
        [0, 1],
      ],
      word: ['C','T','N','E','G','A'],
    },
  ];

  currentLevel = 0;
  revealedCells = [];

  constructor() {
    this.initializeRevealedCells();
  }

  initializeRevealedCells() {
    const level = this.levels[this.currentLevel];
    this.revealedCells = level.grid.map((row, rowIndex) =>
      row.map(
        (cell, cellIndex) =>
          cell === "" ||
          level.revealedCells.some(
            (revealedCell) =>
              revealedCell[0] === rowIndex && revealedCell[1] === cellIndex
          )
      )
    );
  }

  getCurrentGame() {
    return {
      grid: this.levels[this.currentLevel].grid,
      revealedCells: this.revealedCells,
    };
  }

  getCurrentLevel() {
    return this.currentLevel;
  }

  getCurrentLevelTitle() {
    return this.levels[this.currentLevel].title;
  }

  getWord (){
    return this.levels[this.currentLevel].word;
  }

  shuffleWord() {
    const word = [...this.getWord()];
    return word.sort(() => Math.random() - 0.5); 
  }

  checkWord(word) {
    if (typeof word !== "string" || word.length === 1) return false;

    word = word.toUpperCase();

    const grid = this.levels[this.currentLevel].grid;

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[row].length; col++) {
        if (grid[row][col] !== word[0]) continue;

        let horizontalMatch = true;
        let verticalMatch = true;

        for (let wordIndex = 1; wordIndex < word.length; wordIndex++) {
          if (grid[row][col + wordIndex] !== word[wordIndex]) {
            horizontalMatch = false;
          }

          if (
            (grid[row + wordIndex] && grid[row + wordIndex][col]) !==
            word[wordIndex]
          ) {
            verticalMatch = false;
          }

          if (wordIndex === word.length - 1) {
            if (grid[row][col + wordIndex + 1] || grid[row][col - 1]) {
              horizontalMatch = false;
            }

            if (
              (grid[row + wordIndex + 1] && grid[row + wordIndex + 1][col]) ||
              (grid[row - 1] && grid[row - 1][col])
            ) {
              verticalMatch = false;
            }
          }
        }

        if (horizontalMatch) {
          this.revealWordCells(row, col, word.length, "horizontal");
          return true;
        } else if (verticalMatch) {
          this.revealWordCells(row, col, word.length, "vertical");
          return true;
        }
      }
    }
  }

  revealWordCells(startRow, startCol, length, direction) {
    if (direction === "horizontal") {
      for (let i = 0; i < length; i++) {
        this.revealedCells[startRow][startCol + i] = true;
      }
    } else if (direction === "vertical") {
      for (let i = 0; i < length; i++) {
        this.revealedCells[startRow + i][startCol] = true;
      }
    }
  }
  
  revealCell(row, col) {
    const currentGame = this.getCurrentGame(); // เรียกใช้ฟังก์ชันให้ได้ค่าเกมปัจจุบันก่อน
    if (
        currentGame.revealedCells[row] && // ตรวจสอบว่า row มีอยู่จริง
        currentGame.revealedCells[row][col] !== undefined // ตรวจสอบว่า cell มีอยู่
    ) {
        currentGame.revealedCells[row][col] = true; // เปิดตัวอักษร
    } else {
        console.error(`revealCell(${row}, ${col}) failed: Out of bounds`);
    }
  }


  isLevelComplete() {
    return this.revealedCells.every((row) =>
      row.every((cell) => cell === true)
    );
  }

  nextLevel() {
    if (this.currentLevel < this.levels.length - 1) {
      this.currentLevel++;
      this.initializeRevealedCells();
      return true;
    }
    return false;
  }

  resetGame() {
    this.currentLevel = 0;
    this.initializeRevealedCells();
  }
}
