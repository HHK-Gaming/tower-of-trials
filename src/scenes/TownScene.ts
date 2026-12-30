import * as Phaser from "phaser";
import { Player } from "../entities/Player.js";
import { autoSave, type SaveData } from "../save.js";

export class TownScene extends Phaser.Scene {
  private player!: Player;

  constructor() {
    super("TownScene");
  }

  private saved: Partial<SaveData> = {};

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

    // Đi từ rừng lên nên xuất hiện ở giữa mép dưới
    this.player = new Player(
      this,
      this.saved.x ?? width / 2,
      this.saved.y ?? height - 80,
    );
    autoSave(this, this.player);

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
