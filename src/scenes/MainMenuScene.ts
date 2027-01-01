import * as Phaser from "phaser";
import { FONT } from "../font.js";
import { loadSave, describeSave, SLOTS } from "../save.js";

export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super("MainMenuScene");
  }

  private showSlots = false;

  init(data: { showSlots?: boolean }) {
    this.showSlots = !!data.showSlots;
  }

  preload() {
    this.load.image("menu-bg", "assets/images/menu-bg-4k.png");
  }

  create() {
    this.registry.remove("gatePass");
    const cx = this.scale.width / 2;

    this.add
      .image(0, 0, "menu-bg")
      .setOrigin(0)
      .setDisplaySize(this.scale.width, this.scale.height);

    if (this.showSlots) {
      this.showSaveList();
      return;
    }

    this.addButton(250, "Bắt đầu", () =>
      this.scene.start("GameScene", { floor: 0 }),
    );

    this.addButton(
      320,
      "Tiếp tục",
      () => this.scene.restart({ showSlots: true }),
      [0, ...SLOTS].some((slot) => loadSave(slot)),
    );

    this.addButton(390, "Cài đặt", () => {
      if (this.scale.isFullscreen) this.scale.stopFullscreen();
      else this.scale.startFullscreen();
    });

    this.addButton(460, "Thoát", () => {
      this.children.removeAll();
      this.add
        .text(cx, 300, "Cảm ơn bạn đã chơi!\nBạn có thể đóng tab này.", {
          fontFamily: FONT,
          padding: { y: 3 },
          fontSize: "24px",
          align: "center",
        })
        .setOrigin(0.5);
    });
  }

  private showSaveList() {
    [0, ...SLOTS].forEach((slot, i) => {
      const data = loadSave(slot);
      this.addButton(
        200 + i * 70,
        describeSave(slot),
        () => {
          this.registry.set("gatePass", data!.gatePass); // nạp lại quyền qua cổng
          this.scene.start(data!.scene, data!);
        },
        !!data,
        460,
      );
    });
    this.addButton(490, "Quay lại", () => this.scene.restart({}));
  }
  private addButton(
    y: number,
    label: string,
    onClick: () => void,
    enabled = true,
    width = 200,
  ) {
    const cx = this.scale.width / 2;
    const box = this.add
      .rectangle(cx, y, width, 52, 0x3a0d12, 0.9)
      .setStrokeStyle(3, 0xf2a33a);
    const text = this.add
      .text(cx, y, label, {
        fontFamily: FONT,
        padding: { y: 3 },
        fontSize: "22px",
        color: "#ffe8b0",
      })
      .setOrigin(0.5);

    if (!enabled) {
      box.setAlpha(0.6);
      text.setAlpha(0.4);
      return;
    }

    box
      .setInteractive({ useHandCursor: true })
      .on("pointerover", () => box.setFillStyle(0xb8341f, 1))
      .on("pointerout", () => box.setFillStyle(0x3a0d12, 0.9))
      .on("pointerdown", onClick);
  }
}
