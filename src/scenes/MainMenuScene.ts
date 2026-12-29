import * as Phaser from "phaser";

export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super("MainMenuScene");
  }

  preload() {
    this.load.image("menu-bg", "assets/images/menu-bg-action.png");
  }

  create() {
    const cx = this.scale.width / 2;

    this.add
      .image(0, 0, "menu-bg")
      .setOrigin(0)
      .setDisplaySize(this.scale.width, this.scale.height);

    this.add
      .text(cx, 130, "Tower of Trials", {
        fontSize: "52px",
        fontStyle: "bold",
        color: "#ffd166",
        stroke: "#3a0a0a",
        strokeThickness: 10,
      })
      .setOrigin(0.5);

    const save = localStorage.getItem("tot-save");

    this.addButton(250, "Bắt đầu", () =>
      this.scene.start("GameScene", { floor: 0 }),
    );

    this.addButton(
      320,
      "Tiếp tục",
      () => this.scene.start("GameScene", JSON.parse(save!)),
      !!save,
    );

    this.addButton(390, "Cài đặt", () => {
      if (this.scale.isFullscreen) this.scale.stopFullscreen();
      else this.scale.startFullscreen();
    });

    this.addButton(460, "Thoát", () => {
      this.children.removeAll();
      this.add
        .text(cx, 300, "Cảm ơn bạn đã chơi!\nBạn có thể đóng tab này.", {
          fontSize: "24px",
          align: "center",
        })
        .setOrigin(0.5);
    });
  }

  private addButton(
    y: number,
    label: string,
    onClick: () => void,
    enabled = true,
  ) {
    const cx = this.scale.width / 2;
    const box = this.add
      .rectangle(cx, y, 200, 52, 0x3a0d12, 0.9)
      .setStrokeStyle(3, 0xf2a33a);
    const text = this.add
      .text(cx, y, label, { fontSize: "22px", color: "#ffe8b0" })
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
