export class GameManager {
  levels = [
    {
      grid: [
        ["D", "O", "G", ""],
        ["", "W", "", ""],
        ["", "L", "", ""],
      ],
    },
    {
      grid: [
        ["", "C", "A", "T", ""],
        ["", "", "N", "", ""],
        ["", "", "T", "E", "N"],
        ["", "", "", "G", ""],
        ["", "", "", "G", ""],
      ],
    },
  ];

  currentLevel = 0;
  revealedCells = [];

  constructor() {
    this.initializeRevealedCells();
  }

  initializeRevealedCells() {
    this.revealedCells = this.levels[this.currentLevel].grid.map((row) =>
      row.map((cell) => cell === "")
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

  checkWord(word) {
    if (typeof word !== "string" || word.length === 1) return false;

    word = word.toUpperCase();

    const grid =  this.levels[this.currentLevel].grid;

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[row].length; col++) {
        if (grid[row][col] !== word[0]) continue;

        let horizontalMatch = true;
        let verticalMatch = true;

        for (let wordIndex = 1; wordIndex < word.length; wordIndex++) {
          if (grid[row][col + wordIndex] !== word[wordIndex]) {
            horizontalMatch = false;
          }

          if ((grid[row + wordIndex] && grid[row + wordIndex][col]) !== word[wordIndex]) {
            verticalMatch = false;
          }
  
          if (wordIndex === word.length - 1) {
            if (grid[row][col + wordIndex + 1] || grid[row][col - 1]) {
              horizontalMatch = false;
            }

            if ((grid[row + wordIndex + 1] && grid[row + wordIndex + 1][col]) || (grid[row - 1] && grid[row - 1][col])) {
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
