import * as Phaser from "phaser";
import { Player } from "../entities/Player.js";
import { TOWN_COLLISION, GUARD_BLOCK } from "../map/townCollision.js";
import { addUI } from "./UIScene.js";

const W = 2880;
const H = 1920;

const REASONS = [
  {
    text: "Tôi cần tìm thợ rèn để sửa vũ khí.",
    ok: true,
    reply: "Lò rèn đang đỏ lửa đấy. Mở cổng!",
  },
  {
    text: "Tôi bị phục kích trong rừng, cần mua thuốc men.",
    ok: true,
    reply: "Lại bọn cướp... Vào đi, mở cổng!",
  },
  {
    text: "Tôi chỉ đi dạo thôi.",
    ok: false,
    reply: "Thành không phải chỗ dạo chơi. Quay về!",
  },
  {
    text: "Tránh ra, ta muốn vào!",
    ok: false,
    reply: "Hỗn xược! Không ai được vào kiểu đó.",
  },
];

export class TownScene extends Phaser.Scene {
  private player!: Player;
  private dialog?: Phaser.GameObjects.Container | undefined;
  private busy = false; // đang chuyển cảnh
  private lastWarn = 0;

  constructor() {
    super("TownScene");
  }

  private fromCastle = false;

  init(data: { fromCastle?: boolean }) {
    this.fromCastle = data.fromCastle === true;
  }

  preload() {
  this.load.image("gate_open", "assets/images/map/bridge_gate_open.png");
  this.load.image("gate_close", "assets/images/map/bridge_gate_close.png");
  this.load.spritesheet("player", "assets/images/character/knight_walk.png", {
    frameWidth: 176,  // đổi số này = (chiều rộng ảnh PNG) / 4
    frameHeight: 176, // đổi số này = (chiều cao ảnh PNG) / 4
  });
}

  create() {
    this.dialog = undefined;
    this.busy = false;
    const allowed = this.registry.get("gatePass") === true;

    const map = this.add
      .image(0, 0, allowed ? "gate_open" : "gate_close")
      .setOrigin(0)
      .setDisplaySize(W, H);
    this.physics.world.setBounds(0, 0, W, H);

    this.player = new Player(this, 1431, this.fromCastle ? 880 : 1756);
    addUI(this, this.player);

    const walls = this.physics.add.staticGroup();
    for (const [x, y, w, h] of TOWN_COLLISION) {
      walls.add(this.add.zone(x + w / 2, y + h / 2, w, h));
    }
    this.physics.add.collider(this.player, walls);

    // Lính chặn đường
    if (!allowed) {
      const [x, y, w, h] = GUARD_BLOCK;
      const block = this.add.zone(x + w / 2, y + h / 2, w, h);
      this.physics.add.existing(block, true);
      const collider = this.physics.add.collider(this.player, block, () => {
        if (this.time.now - this.lastWarn < 2500) return;
        this.lastWarn = this.time.now;
        this.say("Đứng lại! Bấm vào lính gác để xin vào thành.");
      });

      // Vùng bấm trên 2 anh lính
      const guards = [1300, 1543].map((gx) =>
        this.add
          .zone(gx, 1205, 110, 160)
          .setInteractive({ useHandCursor: true }),
      );
      for (const guard of guards) {
        guard.on("pointerdown", () => {
          this.askReason(() => {
            this.registry.set("gatePass", true);
            collider.destroy();
            block.destroy();
            guards.forEach((g) => g.destroy());
            map.setTexture("gate_open").setDisplaySize(W, H);
            this.cameras.main.shake(500, 0.003);
          });
        });
      }
    }

    // Cổng thành -> vào trong thành
    this.portal(1443, 775, 160, 40, () =>
      this.fade(() => this.scene.start("CastleScene")),
    );
    // Mép dưới -> về rừng
    this.portal(1431, 1900, 200, 40, () =>
      this.fade(() => this.scene.start("GameScene", { x: 1436, y: 150 })),
    );

    this.cameras.main
      .setZoom(0.5)
      .setBounds(0, 0, W, H)
      .startFollow(this.player);
  }

  update() {
  if (this.dialog || this.busy) {
    (this.player.body as Phaser.Physics.Arcade.Body).setVelocity(0, 0);
    this.player.anims.stop(); // dừng animation khi đứng thoại/chuyển cảnh
    return;
  }
  this.player.move();
}

  private portal(x: number, y: number, w: number, h: number, go: () => void) {
    const zone = this.add.zone(x, y, w, h);
    this.physics.add.existing(zone, true);
    this.physics.add.overlap(this.player, zone, () => {
      if (!this.busy) go();
    });
  }

  private fade(then: () => void) {
    this.busy = true;
    this.cameras.main.fadeOut(300);
    this.cameras.main.once("camerafadeoutcomplete", then);
  }

  // Khung thoại đặt giữa màn hình, bù lại zoom của camera
  private panel(height: number) {
    const cam = this.cameras.main;
    const width = Math.min(560, cam.width - 32);
    const box = this.add
      .container(cam.midPoint.x, cam.midPoint.y)
      .setScale(1 / cam.zoom)
      .setDepth(1000);
    box.add(
      this.add
        .rectangle(0, 0, width, height, 0x1c140d, 0.95)
        .setStrokeStyle(3, 0xc9a25a)
        .setInteractive(), // chặn bấm xuyên xuống lính
    );
    return { box, width };
  }

  private label(y: number, text: string, width: number, color = "#f3e6c4") {
    return this.add
      .text(0, y, text, {
        fontSize: "17px",
        color,
        align: "center",
        wordWrap: { width: width - 40 },
      })
      .setOrigin(0.5);
  }

  private say(message: string) {
    if (this.dialog) return;
    const { box, width } = this.panel(70);
    box.add(this.label(0, message, width));
    box.y += 180 / this.cameras.main.zoom;
    this.time.delayedCall(2000, () => box.destroy());
  }

  private askReason(onAccept: () => void) {
    if (this.dialog || this.busy) return;
    const { box, width } = this.panel(300);
    this.dialog = box;
    box.add(
      this.label(
        -115,
        "Lính gác: Ngươi vào thành có việc gì?",
        width,
        "#ffd66b",
      ),
    );

    REASONS.forEach((reason, i) => {
      const button = this.label(-60 + i * 55, reason.text, width)
        .setPadding(10, 8)
        .setBackgroundColor("#4a3520")
        .setInteractive({ useHandCursor: true });
      button.on("pointerdown", () => {
        box.removeBetween(1, undefined, true); // giữ lại nền
        box.add(this.label(0, `Lính gác: ${reason.reply}`, width));
        this.time.delayedCall(1600, () => {
          box.destroy();
          this.dialog = undefined;
          if (reason.ok) onAccept();
        });
      });
      box.add(button);
    });
  }
}
