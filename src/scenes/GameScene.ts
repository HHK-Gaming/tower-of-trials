import * as Phaser from "phaser";
import { Player } from "../entities/Player.js";
import { autoSave, type SaveData } from "../save.js";
import { FOREST_COLLISION } from "../map/collision.js";
import { addUI } from "./UIScene.js";

export class GameScene extends Phaser.Scene {
  private player!: Player;

  constructor() {
    super("GameScene");
  }

  private saved: Partial<SaveData> = {};

  init(data: Partial<SaveData>) {
    this.saved = data;
  }

  preload() {
    this.load.image("forest", "assets/images/map/forest_start.png");
    this.load.image("player", "assets/images/character/knight.png");
  }

  create() {
    this.add.image(0, 0, "forest").setOrigin(0);
    this.physics.world.setBounds(0, 0, 2880, 1920);

    this.player = new Player(this, this.saved.x ?? 820, this.saved.y ?? 1208);
    autoSave(this, this.player); //save game
    addUI(this, this.player); // menu

    // Vùng cấm đi
    const walls = this.physics.add.staticGroup();
    for (const [x, y, w, h] of FOREST_COLLISION) {
      const zone = this.add.zone(x + w / 2, y + h / 2, w, h);
      walls.add(zone);
    }
    this.physics.add.collider(this.player, walls);

    // Lối ra phía bắc: đi vào là chuyển sang map Thành
    const exit = this.add.zone(1440, 20, 220, 40);
    this.physics.add.existing(exit, true);
    let leaving = false;
    this.physics.add.overlap(this.player, exit, () => {
      if (leaving) return;
      leaving = true;
      this.cameras.main.fadeOut(400);
      this.cameras.main.once("camerafadeoutcomplete", () =>
        this.scene.start("TownScene"),
      );
    });

    this.cameras.main
      .setZoom(0.5)
      .setBounds(0, 0, 2880, 1920)
      .startFollow(this.player);
  }

  update() {
    this.player.move();
  }
}
