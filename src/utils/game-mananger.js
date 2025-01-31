export class GameManager {
  currentGame = {
    grid: [
      ["", "C", "A", "T", ""],
      ["", "", "N", "", ""],
      ["", "", "T", "E", "N"],
    ],
    words: ["CAT", "ANT", "TEN"]
  };

  getCurrentGame() {
    return this.currentGame;
  }
}
