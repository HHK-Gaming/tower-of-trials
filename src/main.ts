import * as Phaser from "phaser";
import MainMenuScene from "./scenes/MainMenuScene.js";
import { GameScene } from "./scenes/GameScene.js";
import { TownScene } from "./scenes/TownScene.js";
import { UIScene } from "./scenes/UIScene.js";
import { loadFont } from "./font.js";
import { CastleScene } from "./scenes/CastleScene.js";

loadFont().then(() => {
  new Phaser.Game({
    type: Phaser.AUTO,
    width: 1300,
    height: 600,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    physics: { default: "arcade", arcade: { debug: true } },
    scene: [MainMenuScene, GameScene, TownScene, CastleScene, UIScene],
  });
});
