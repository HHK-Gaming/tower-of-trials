import * as Phaser from "phaser";
import type { Stats } from "../types/index.js";

const SPEED = 500;

type Keys = Record<
  "up" | "down" | "left" | "right" | "w" | "a" | "s" | "d",
  Phaser.Input.Keyboard.Key
>;

type Direction = "down" | "left" | "right" | "up";

// Frame đứng yên (lấy frame đầu tiên của mỗi hàng trong lưới 4x4)
const IDLE_FRAME: Record<Direction, number> = {
 down: 0,
  left: 8,
  right: 16,
  up: 24,
};

export class Player extends Phaser.Physics.Arcade.Sprite {
  private keys: Keys;
  private facing: Direction = "down";

  stats: Stats = {
    hp: 100,
    maxHp: 100,
    mp: 50,
    maxMp: 50,
    attack: 10,
    speed: 200,
  };

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "player", IDLE_FRAME.down);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);

    // Chỉnh tỷ lệ nhân vật (giảm xuống nếu thấy còn to so với cửa nhà gỗ)
    this.setScale(0.8);

    // Vùng va chạm ở phần chân, tự co giãn theo kích thước frame thật
    const body = this.body as Phaser.Physics.Arcade.Body;
    const hitW = this.width * 0.32;
    const hitH = this.height * 0.15;
    body.setSize(hitW, hitH).setOffset((this.width - hitW) / 2, this.height - hitH - 6);

    this.createAnimations(scene);

    this.keys = scene.input.keyboard!.addKeys({
      up: "UP",
      down: "DOWN",
      left: "LEFT",
      right: "RIGHT",
      w: "W",
      a: "A",
      s: "S",
      d: "D",
    }) as Keys;
  }

  private createAnimations(scene: Phaser.Scene) {
    const defs: Array<{ key: string; start: number; end: number }> = [
  { key: "walk-down", start: 0, end: 7 },
  { key: "walk-left", start: 8, end: 15 },
  { key: "walk-right", start: 16, end: 23 },
  { key: "walk-up", start: 24, end: 31 },
];

    for (const { key, start, end } of defs) {
      // Kiểm tra trước để tránh lỗi trùng animation khi chuyển qua lại giữa GameScene và TownScene
      if (scene.anims.exists(key)) continue;
      scene.anims.create({
        key,
        frames: scene.anims.generateFrameNumbers("player", { start, end }),
        frameRate: 8,
        repeat: -1,
      });
    }
  }

  move() {
    const k = this.keys;
    const x =
      Number(k.right.isDown || k.d.isDown) -
      Number(k.left.isDown || k.a.isDown);
    const y =
      Number(k.down.isDown || k.s.isDown) - Number(k.up.isDown || k.w.isDown);

    // normalize để đi chéo không nhanh hơn đi thẳng
    const v = new Phaser.Math.Vector2(x, y).normalize().scale(SPEED);
    this.setVelocity(v.x, v.y);

    if (x === 0 && y === 0) {
      this.anims.stop();
      this.setFrame(IDLE_FRAME[this.facing]);
      return;
    }

    // Ưu tiên hướng ngang nếu đi chéo
    if (x !== 0) {
      this.facing = x < 0 ? "left" : "right";
    } else {
      this.facing = y < 0 ? "up" : "down";
    }

    this.anims.play(`walk-${this.facing}`, true);
  }
}