import * as Phaser from "phaser";
import type { Stats } from "../types/index.js";
const SPEED = 500;

type Keys = Record<
  "up" | "down" | "left" | "right" | "w" | "a" | "s" | "d",
  Phaser.Input.Keyboard.Key
>;

export class Player extends Phaser.Physics.Arcade.Sprite {
  private keys: Keys;
  stats: Stats = {
    hp: 100,
    maxHp: 100,
    mp: 50,
    maxMp: 50,
    attack: 10,
    speed: 200,
  };

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "player");
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
    this.setScale(1.5);

    // Vùng va chạm chỉ ở phần chân
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(24, 16).setOffset((this.width - 24) / 2, this.height - 16);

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

    if (x !== 0) this.setFlipX(x < 0);
  }
}
