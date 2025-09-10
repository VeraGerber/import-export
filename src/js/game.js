import Character from './domain.js';

class Game {
  start() {
    console.log('game started');
  }
}

class GameSavingData {
  // логика сохранения игры (заглушка)
}

function readGameSaving() {
  // заглушка чтения сохранения
}

function writeGameSaving() {
  // заглушка записи сохранения
}

export default Game;
export { GameSavingData, readGameSaving, writeGameSaving };