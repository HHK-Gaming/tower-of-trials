import * as Phaser from "phaser";

export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super("MainMenuScene");
  }

  create() {
    this.add
      .text(400, 130, "Tower of Trials", { fontSize: "44px" })
      .setOrigin(0.5);

    const save = localStorage.getItem("tot-save");

    this.addButton(250, "Bắt đầu", () =>
      this.scene.start("GameScene", { floor: 0 }),
    );

    this.addButton(
      320,
      "Tiếp tục",
      () => {
        const data = JSON.parse(save!);
        this.scene.start("GameScene", data);
      },
      !!save,
    );

    this.addButton(390, "Cài đặt", () => {
      if (this.scale.isFullscreen) this.scale.stopFullscreen();
      else this.scale.startFullscreen();
    });

    this.addButton(460, "Thoát", () => {
      this.children.removeAll();
      this.add
        .text(400, 300, "Cảm ơn bạn đã chơi!\nBạn có thể đóng tab này.", {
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
    const box = this.add.rectangle(400, y, 240, 52, 0x333355);
    const text = this.add
      .text(400, y, label, { fontSize: "22px" })
      .setOrigin(0.5);

    if (!enabled) {
      box.setAlpha(0.4);
      text.setAlpha(0.4);
      return;
    }

    box
      .setInteractive({ useHandCursor: true })
      .on("pointerover", () => box.setFillStyle(0x5555aa))
      .on("pointerout", () => box.setFillStyle(0x333355))
      .on("pointerdown", onClick);
  }
}
