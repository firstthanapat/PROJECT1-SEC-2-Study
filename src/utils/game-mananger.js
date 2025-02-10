export class GameManager {
  levels = [
    {
      grid: [
        ["L", "", "A", ""],
        ["A", "", "L", ""],
        ["W", "A", "L", "L"],
      ],
      revealedCells: [
        [0, 0],
      ],
      word: ['L','L','A','W'],
    },
    {
      grid: [
        ["", "Y", "E", "S", ""],
        ["", "", "A", "", ""],
        ["", "", "S", "E","A"],
        ["S", "A","Y", "", ""],
      ],
      revealedCells: [
        [0, 1],
      ],
      word: ['S','A','Y','E'],
    },
    {
      grid: [
        ["N", "A","P", "", ""],
        ["", "", "L", "A", "P"],
        ["", "", "A", "", "A"],
        ["P", "A","N", "", "L"],
      ],
      revealedCells: [
        [0, 2],
      ],
      word: ['L','P','A','N'],
    },
    {
      grid: [
        ["", "", "F", "A", "R"],
        ["", "R", "", "R", ""],
        ["F", "A", "R", "M", ""],
        ["", "M", "", "", ""],
      ],
      revealedCells: [
        [0, 1],
      ],
      word: ['F','R','A','M'],
    },
    {
      grid: [
        ["", "S", "", "S", "E", "W"],
        ["", "T", "", "E", "", "E"],
        ["W", "E", "S", "T", "", "T"],
        ["", "W", "", "", "", ""],
      ],
      revealedCells: [
        [0, 2],
      ],
      word: ['S','E','W','T'],
    },
    {
      grid: [
        ["G", "A", "P", "", "P"],
        ["", "", "A", "P", "E"],
        ["", "", "G", "", "A"],
        ["A", "G", "E", "", ""],
      ],
      revealedCells: [
        [0, 1],
      ],
      word: ['A','P','G','E'],
    },
    {
      grid: [
        ["R", "E", "A", "R", ""],
        ["A", "", "R", "", "E"],
        ["R", "", "E", "A", "R"],
        ["E", "", "", "", "A"],
      ],
      revealedCells: [
        [0, 1],
      ],
      word: ['A','R','R','E'],
    },
    {
      grid: [
        ["", "", "", "", "T", "I", "N"],
        ["P", "I", "T", "", "I", "", ""],
        ["I", "", "R", "I", "P", "", ""],
        ["N", "", "I", "", "", "", ""],
        ["", "", "P", "R", "I", "N", "T"],
      ],
      revealedCells: [
        [0, 1],
      ],
      word: ['I','P','N','T', 'R'],
    },
    {
      grid: [
        ["", "", "S", "O", "M", "E", ""],
        ["", "", "U", "", "O", "", "U"],
        ["", "", "M", "", "U", "", "S"],
        ["", "", "", "", "S", "U", "E"],
        ["M", "U", "S", "E", "", "", ""],
      ],
      revealedCells: [
        [0, 0],
      ],
      word: ['U','M','S','E', 'O'],
    },
    {
      grid: [
        ["T", "", "", "", "", "", ""],
        ["H", "I", "S", "", "H", "I", "T"],
        ["I", "", "I", "", "I", "", ""],
        ["S", "I", "G", "H", "T", "", ""],
        ["", "", "N", "", "S", "I", "T"],
      ],
      revealedCells: [
        [0, 0],
      ],
      word: ['I','T','H','G', 'S'],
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
  

  // ฟังก์ชันเปิดตัวอักษร (Hint)
  revealCell(row, col) {
    const currentGame = this.getCurrentGame(); // ดึงค่าเกมปัจจุบัน
    if (
        currentGame.revealedCells[row] && // ตรวจ row
        currentGame.revealedCells[row][col] !== undefined // ตรวจ cell 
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
