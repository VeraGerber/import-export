import Game, { GameSavingData, readGameSaving as loadGame, writeGameSaving as saveGame } from './game.js';

const game = new Game();
game.start();

// Примеры вызова, если нужно:
console.log(GameSavingData);
loadGame();
saveGame();
