import * as Phaser from "phaser";
import { Player } from "../entities/Player.js";
import {
  CASTLE_COLLISION,
  CASTLE_EXIT,
  CASTLE_SIZE,
  CASTLE_SPAWN,
} from "../map/castleCollision.js";
import { addUI } from "./UIScene.js";

const CASTLE_SCALE = 1.6; // tăng số này để thành to hơn

export class CastleScene extends Phaser.Scene {
  private player!: Player;
  private leaving = false;

  constructor() {
    super("CastleScene");
  }

  preload() {
    this.load.image("castle", "assets/images/map/castle_town_preview.png");
    this.load.image("player", "assets/images/character/knight.png");
  }

  create() {
    this.leaving = false;
    const k = CASTLE_SCALE;
    const width = CASTLE_SIZE.width * k;
    const height = CASTLE_SIZE.height * k;

    this.add.image(0, 0, "castle").setOrigin(0).setDisplaySize(width, height);
    this.physics.world.setBounds(0, 0, width, height);

    this.player = new Player(this, CASTLE_SPAWN.x * k, CASTLE_SPAWN.y * k);
    addUI(this, this.player);

    const walls = this.physics.add.staticGroup();
    for (const [x, y, w, h] of CASTLE_COLLISION) {
      walls.add(this.add.zone((x + w / 2) * k, (y + h / 2) * k, w * k, h * k));
    }
    this.physics.add.collider(this.player, walls);

    // Đi xuống phía cổng để ra ngoài
    const exit = this.add.zone(
      CASTLE_EXIT.x * k,
      CASTLE_EXIT.y * k,
      CASTLE_EXIT.width * k,
      CASTLE_EXIT.height * k,
    );
    this.physics.add.existing(exit, true);
    this.physics.add.overlap(this.player, exit, () => {
      if (this.leaving) return;
      this.leaving = true;
      this.cameras.main.fadeOut(300);
      this.cameras.main.once("camerafadeoutcomplete", () =>
        this.scene.start("TownScene", { fromCastle: true }),
      );
    });

    this.cameras.main
      .setZoom(0.5)
      .setBounds(0, 0, width, height)
      .startFollow(this.player);
    this.cameras.main.fadeIn(300);
  }

  update() {
    if (this.leaving) {
      (this.player.body as Phaser.Physics.Arcade.Body).setVelocity(0, 0);
      return;
    }
    this.player.move();
  }
}
