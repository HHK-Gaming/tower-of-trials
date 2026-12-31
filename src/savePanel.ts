import * as Phaser from "phaser";
import { FONT } from "./font.js";
import { describeSave, SLOTS } from "./save.js";

// Bảng chọn ô lưu trong game
export function buildSavePanel(
  scene: Phaser.Scene,
  cx: number,
  cy: number,
  onPick: (slot: number) => void,
  onClose: () => void,
) {
  const items: Phaser.GameObjects.GameObject[] = [
    scene.add
      .rectangle(cx, cy, 520, 380, 0x1c1410, 0.95)
      .setStrokeStyle(3, 0xf2a33a),
    scene.add
      .text(cx, cy - 145, "Chọn ô để lưu", {
        fontFamily: FONT,
        padding: { y: 3 },
        fontSize: "26px",
        color: "#ffd166",
      })
      .setOrigin(0.5),
    scene.add
      .text(cx + 235, cy - 165, "X", {
        fontFamily: FONT,
        padding: { y: 3 },
        fontSize: "24px",
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true })
      .on("pointerdown", onClose),
  ];

  SLOTS.forEach((slot, i) => {
    const y = cy - 60 + i * 75;
    const box = scene.add
      .rectangle(cx, y, 460, 56, 0x3a0d12)
      .setStrokeStyle(2, 0xf2a33a)
      .setInteractive({ useHandCursor: true })
      .on("pointerover", () => box.setFillStyle(0xb8341f))
      .on("pointerout", () => box.setFillStyle(0x3a0d12))
      .on("pointerdown", () => onPick(slot));
    const text = scene.add
      .text(cx, y, describeSave(slot), {
        fontFamily: FONT,
        padding: { y: 3 },
        fontSize: "18px",
        color: "#ffe8b0",
      })
      .setOrigin(0.5);
    items.push(box, text);
  });

  return items;
}
