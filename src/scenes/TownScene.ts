import * as Phaser from "phaser";
import { Player } from "../entities/Player.js";
import { autoSave, type SaveData } from "../save.js";
import { addUI } from "./UIScene.js";

export class TownScene extends Phaser.Scene {
  private player!: Player;
  private saved: Partial<SaveData> = {};

  constructor() {
    super("TownScene");
  }

  init(data: Partial<SaveData>) {
    this.saved = data;
  }

  preload() {
    this.load.image("town", "assets/images/map/castle_town.png");
    this.load.image("player", "assets/images/character/knight.png");
  }

  create() {
    const map = this.add.image(0, 0, "town").setOrigin(0);
    const { width, height } = map;
    this.physics.world.setBounds(0, 0, width, height);

    this.player = new Player(this, this.saved.x ?? width / 2, 0);
    // vị trí thấp nhất mà chân chưa chạm lối về
    const maxY = height - 40 - this.player.displayHeight / 2 - 10;
    this.player.y = Math.min(this.saved.y ?? maxY, maxY);
    autoSave(this, this.player);
    addUI(this, this.player);

    // Lối về rừng ở mép dưới
    const exit = this.add.zone(width / 2, height - 20, 300, 40);
    this.physics.add.existing(exit, true);
    let leaving = false;
    this.physics.add.overlap(this.player, exit, () => {
      if (leaving) return;
      leaving = true;
      this.cameras.main.fadeOut(400);
      this.cameras.main.once("camerafadeoutcomplete", () =>
        // xuất hiện dưới lối phía bắc của rừng
        this.scene.start("GameScene", { x: 1440, y: 140 }),
      );
    });

    this.cameras.main
      .setZoom(0.5)
      .setBounds(0, 0, width, height)
      .startFollow(this.player)
      .fadeIn(400);
  }

  update() {
    this.player.move();
  }
}
