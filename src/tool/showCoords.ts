import * as Phaser from "phaser";

// Gọi trong create(): showCoords(this) hoặc showCoords(this, this.player)
export function showCoords(
  scene: Phaser.Scene,
  player?: { x: number; y: number },
) {
  const info = scene.add
    .text(0, 0, "", { fontSize: "18px", backgroundColor: "#000000" })
    .setScrollFactor(0)
    .setDepth(1000);

  let clicked = "";
  let first: { x: number; y: number } | null = null;

  const onClick = (p: Phaser.Input.Pointer) => {
    const x = Math.round(p.worldX);
    const y = Math.round(p.worldY);
    clicked = `Bấm: x ${x}, y ${y}`;
    console.log(`Điểm: [${x}, ${y}]`);

    // Cứ 2 lần bấm thì tạo ra 1 vùng [x, y, rộng, cao]
    if (!first) {
      first = { x, y };
      return;
    }
    const rect = [
      Math.min(first.x, x),
      Math.min(first.y, y),
      Math.abs(x - first.x),
      Math.abs(y - first.y),
    ];
    console.log(`Vùng: [${rect.join(", ")}],`);
    first = null;
  };

  const update = () => {
    // giữ chữ ở góc trên trái dù camera đang zoom
    const cam = scene.cameras.main;
    info
      .setScale(1 / cam.zoom)
      .setPosition(
        cam.width / 2 + (10 - cam.width / 2) / cam.zoom,
        cam.height / 2 + (10 - cam.height / 2) / cam.zoom,
      );

    const pos = player
      ? `Player: x ${Math.round(player.x)}, y ${Math.round(player.y)}\n`
      : "";
    info.setText(pos + clicked);
  };

  scene.input.on("pointerdown", onClick);
  scene.events.on("update", update);
  scene.events.once("shutdown", () => {
    scene.input.off("pointerdown", onClick);
    scene.events.off("update", update);
  });
}

//hướng dẫn dùng
//import { showCoords } from "../showCoords.js"; vào file map cần lấy toạ độ
//Và gọi trong create(), sau dòng tạo nhân vật: showCoords(this, this.player);
