import * as Phaser from "phaser";
import { FONT } from "../font.js";
import { saveGame } from "../save.js";
import { buildSavePanel } from "../savePanel.js";
import type { Stats } from "../types/index.js";

// chỉ số tạm, sau này lấy từ nhân vật
const STATS: Stats = {
  hp: 100,
  maxHp: 100,
  mp: 50,
  maxMp: 50,
  attack: 10,
  speed: 200,
};

// bảng màu và font chung
const GOLD = 0xc9a24a;
const BRONZE = 0x6b4f2a;
const LEATHER = 0x1b120c;

interface UIData {
  game: Phaser.Scene;
  player: { x: number; y: number };
}

// Gọi trong create() của map: addUI(this, this.player)
export function addUI(game: Phaser.Scene, player: { x: number; y: number }) {
  game.scene.launch("UIScene", { game, player });
  game.events.once("shutdown", () => game.scene.stop("UIScene"));
}

export class UIScene extends Phaser.Scene {
  private info!: UIData;
  private panel: Phaser.GameObjects.Container | null = null;
  private opened = "";

  constructor() {
    super("UIScene");
  }

  init(data: UIData) {
    this.info = data;
    this.panel = null;
    this.opened = "";
  }

  create() {
    const items: Phaser.GameObjects.GameObject[] = [];
    const dropdown = this.add.container(0, 0).setVisible(false).setDepth(10);

    const choose = (action: () => void) => () => {
      dropdown.setVisible(false);
      action();
    };

    const entries: [string, () => void][] = [
      ["Kho đồ", () => this.toggle("Kho đồ")],
      ["Lưu", () => this.toggle("Lưu")],
      ["Hướng dẫn", () => this.toggle("Hướng dẫn")],
      [
        "Màn hình chính",
        () => {
          saveGame(this.info.game, this.info.player);
          this.scene.stop(this.info.game.scene.key);
          this.scene.start("MainMenuScene");
        },
      ],
    ];

    entries.forEach(([label, action], i) => {
      items.push(...this.addButton(84 + i * 46, label, choose(action)));
    });
    dropdown.add(items);

    this.addButton(34, "☰ Menu", () => dropdown.setVisible(!dropdown.visible));
  }

  private addButton(y: number, label: string, onClick: () => void) {
    const x = 98;
    const box = this.add
      .rectangle(x, y, 176, 42, LEATHER, 0.95)
      .setStrokeStyle(2, GOLD)
      .setInteractive({ useHandCursor: true });
    const inner = this.add.rectangle(x, y, 168, 34).setStrokeStyle(1, BRONZE);
    const text = this.add
      .text(x, y, label, {
        fontFamily: FONT,
        padding: { y: 3 },
        fontSize: "18px",
        color: "#f1d9a0",
      })
      .setOrigin(0.5);

    box
      .on("pointerover", () => {
        box.setFillStyle(0x4a1c14, 1);
        text.setColor("#ffffff");
      })
      .on("pointerout", () => {
        box.setFillStyle(LEATHER, 0.95);
        text.setColor("#f1d9a0");
      })
      .on("pointerdown", onClick);

    return [box, inner, text];
  }

  // khung viền vàng có hạt kim cương ở 4 góc
  private frame(x: number, y: number, w: number, h: number) {
    const g = this.add.graphics();
    g.fillStyle(LEATHER, 0.97).fillRect(x, y, w, h);
    g.lineStyle(3, GOLD).strokeRect(x, y, w, h);
    g.lineStyle(1, BRONZE).strokeRect(x + 7, y + 7, w - 14, h - 14);
    g.fillStyle(GOLD);
    for (const [px, py] of [
      [x, y],
      [x + w, y],
      [x, y + h],
      [x + w, y + h],
    ] as const) {
      g.fillTriangle(px - 9, py, px, py - 9, px + 9, py);
      g.fillTriangle(px - 9, py, px, py + 9, px + 9, py);
    }
    return g;
  }

  // Bấm lần nữa thì đóng. Khi bảng đang mở thì game tạm dừng
  private toggle(title: string) {
    const same = this.opened === title;
    this.panel?.destroy();
    this.panel = null;
    this.opened = "";

    if (same) {
      this.scene.resume(this.info.game.scene.key);
      return;
    }

    this.scene.pause(this.info.game.scene.key);
    this.opened = title;

    const cx = this.scale.width / 2;
    const cy = this.scale.height / 2;

    if (title === "Kho đồ") {
      this.panel = this.add.container(0, 0, this.buildInventory(cx, cy));
      return;
    }

    if (title === "Lưu") {
      const items = buildSavePanel(
        this,
        cx,
        cy,
        (slot) => {
          saveGame(this.info.game, this.info.player, slot);
          this.toggle("Lưu");
          this.toast(`Đã lưu vào ô ${slot}`);
        },
        () => this.toggle("Lưu"),
      );
      this.panel = this.add.container(0, 0, items);
      return;
    }

    const items: Phaser.GameObjects.GameObject[] = [
      this.frame(cx - 260, cy - 190, 520, 380),
      this.add
        .text(cx, cy - 155, title, {
          fontFamily: FONT,
          padding: { y: 3 },
          fontSize: "28px",
          color: "#ffd166",
        })
        .setOrigin(0.5),
      this.add
        .text(cx + 235, cy - 165, "X", {
          fontFamily: FONT,
          padding: { y: 3 },
          fontSize: "24px",
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .on("pointerdown", () => this.toggle(title)),
    ];

    items.push(
      this.add
        .text(
          cx,
          cy + 10,
          [
            "Di chuyển: WASD hoặc phím mũi tên",
            "Lối phía bắc rừng: đi đến Thành",
            "Lối phía nam Thành: về rừng",
            "ESC: lưu và về màn hình chính",
            "Game cũng tự lưu mỗi 2 giây",
          ],
          {
            fontFamily: FONT,
            padding: { y: 3 },
            fontSize: "20px",
            lineSpacing: 14,
          },
        )
        .setOrigin(0.5),
    );

    this.panel = this.add.container(0, 0, items);
  }

  private buildInventory(cx: number, cy: number) {
    const items: Phaser.GameObjects.GameObject[] = [];
    const left = cx - 240;
    const top = cy - 240;

    // ô chữ nhật nền tối, viền đồng
    const box = (x: number, y: number, w: number, h: number) => {
      const rect = this.add
        .rectangle(x, y, w, h, 0x0f0a07, 0.95)
        .setOrigin(0)
        .setStrokeStyle(2, BRONZE);
      items.push(rect);
      return rect;
    };

    // ô đồ 46x46, viền sáng vàng khi rê chuột
    const slot = (x: number, y: number) => {
      const rect = box(x, y, 46, 46).setInteractive();
      rect
        .on("pointerover", () =>
          rect.setFillStyle(0x3a2814).setStrokeStyle(2, 0xffd166),
        )
        .on("pointerout", () =>
          rect.setFillStyle(0x0f0a07, 0.95).setStrokeStyle(2, BRONZE),
        );
    };

    const style = (color: string, size = 16) => ({
      fontFamily: FONT,
      padding: { y: 3 },
      fontSize: `${size}px`,
      color,
    });

    items.push(this.frame(left, top, 480, 480));
    items.push(
      this.add
        .text(cx, top + 25, "⚜ KHO ĐỒ ⚜", style("#ffd166", 20))
        .setOrigin(0.5),
    );

    // 8 ô đồ: 4 ô bên trái và 4 ô bên phải nhân vật
    for (let i = 0; i < 4; i++) {
      slot(left + 24, top + 44 + i * 48);
      slot(left + 226, top + 44 + i * 48);
    }

    // khung xem nhân vật
    box(left + 76, top + 44, 144, 190).setStrokeStyle(2, GOLD);
    const hero = this.add.image(left + 148, top + 139, "player");
    hero.setScale(Math.min(170 / hero.height, 120 / hero.width));
    items.push(hero);

    // chỉ số nhân vật, dòng cuối là chỉ số ẩn
    const rows: [string, string][] = [
      ["Máu", `${STATS.hp}/${STATS.maxHp}`],
      ["Mana", `${STATS.mp}/${STATS.maxMp}`],
      ["Tấn công", `${STATS.attack}`],
      ["Tốc độ", `${STATS.speed}`],
      ["Chỉ số ẩn", "???"],
    ];
    rows.forEach(([name, value], i) => {
      const y = top + 44 + i * 38;
      const hidden = value === "???";
      const row = box(left + 280, y, 176, 36);
      if (hidden) row.setStrokeStyle(2, 0x7b4fa6);
      items.push(
        this.add
          .text(left + 290, y + 18, name, style(hidden ? "#b98be0" : "#c9b283"))
          .setOrigin(0, 0.5),
        this.add
          .text(
            left + 446,
            y + 18,
            value,
            style(hidden ? "#b98be0" : "#ffffff"),
          )
          .setOrigin(1, 0.5),
      );
    });

    // túi đồ 3x9
    for (let i = 0; i < 27; i++) {
      slot(left + 24 + (i % 9) * 48, top + 256 + Math.floor(i / 9) * 48);
    }
    // thanh đồ nhanh
    for (let i = 0; i < 9; i++) slot(left + 24 + i * 48, top + 416);

    const close = this.add
      .text(left + 454, top + 25, "✕", style("#f1d9a0", 20))
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true })
      .on("pointerdown", () => this.toggle("Kho đồ"));
    items.push(close);

    return items;
  }

  private toast(message: string) {
    const text = this.add
      .text(this.scale.width / 2, 90, message, {
        fontFamily: FONT,
        fontSize: "20px",
        backgroundColor: "#000000",
        padding: { x: 12, y: 6 },
      })
      .setOrigin(0.5);
    this.time.delayedCall(1200, () => text.destroy());
  }
}
