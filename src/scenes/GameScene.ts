import * as Phaser from "phaser";
import { Player } from "../entities/Player.js";
import { autoSave, type SaveData } from "../save.js";
import { FOREST_COLLISION } from "../map/collision.js";
import { addUI } from "./UIScene.js";

const WORLD_W = 2880;
const WORLD_H = 1920;
const SPAWN = { x: 785, y: 1330 }; // trước cửa nhà gỗ
const NORTH_ROAD_BLOCKED = false; // mở đường để đi lên Thành

export class GameScene extends Phaser.Scene {
  private player!: Player;
  private saved: Partial<SaveData> = {};

  constructor() {
    super("GameScene");
  }

  init(data: Partial<SaveData>) {
    this.saved = data;
  }

  preload() {
  this.load.image("forest", "assets/images/map/forest_start_new.png");
  this.load.spritesheet("player", "assets/images/character/knight_move_set.png", {
    frameWidth: 176,  // đổi số này = (chiều rộng ảnh PNG) / 4
    frameHeight: 176, // đổi số này = (chiều cao ảnh PNG) / 4
  });
}

  create() {
    // Ảnh gốc 1248x831 nên phải kéo giãn cho vừa world
    this.add
      .image(0, 0, "forest")
      .setOrigin(0)
      .setDisplaySize(WORLD_W, WORLD_H);
    this.physics.world.setBounds(0, 0, WORLD_W, WORLD_H);

    const blocked = NORTH_ROAD_BLOCKED
      ? [...FOREST_COLLISION]
      : FOREST_COLLISION;

    // Vị trí lưu từ map cũ có thể nằm trong vật cản => về điểm xuất phát
    const { x = SPAWN.x, y = SPAWN.y } = this.saved;
    const stuck = blocked.some(
      ([bx, by, w, h]) => x >= bx && x < bx + w && y >= by && y < by + h,
    );
    const start = stuck ? SPAWN : { x, y };

    this.player = new Player(this, start.x, start.y);
    autoSave(this, this.player); //save game
    addUI(this, this.player); // menu

    // Vùng cấm đi
    const walls = this.physics.add.staticGroup();
    for (const [x, y, w, h] of blocked) {
      const zone = this.add.zone(x + w / 2, y + h / 2, w, h);
      walls.add(zone);
    }
    this.physics.add.collider(this.player, walls);

    // Lối ra phía bắc: đi vào là chuyển sang map Thành
    const exit = this.add.zone(1436, 20, 150, 40);
    this.physics.add.existing(exit, true);
    let leaving = false;
    this.physics.add.overlap(this.player, exit, () => {
      if (leaving) return;
      leaving = true;
      this.cameras.main.fadeOut(400);
      this.cameras.main.once("camerafadeoutcomplete", () =>
        this.scene.start("TownScene", { fromCastle: false }),
      );
    });

    this.cameras.main
      .setZoom(0.5)
      .setBounds(0, 0, WORLD_W, WORLD_H)
      .startFollow(this.player);
  }

  update() {
    this.player.move();
  }
}
