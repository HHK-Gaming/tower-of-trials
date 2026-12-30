import * as Phaser from "phaser";

const SAVE_KEY = "tot-save";

export interface SaveData {
  scene: string;
  x: number;
  y: number;
}

export function loadSave(): SaveData | null {
  try {
    const data = JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null");
    return data?.scene ? data : null;
  } catch {
    return null;
  }
}

export function autoSave(
  scene: Phaser.Scene,
  player: { x: number; y: number },
) {
  const save = () => {
    const data: SaveData = {
      scene: scene.scene.key,
      x: Math.round(player.x),
      y: Math.round(player.y),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  };

  save(); // lưu ngay khi vào map
  scene.time.addEvent({ delay: 2000, loop: true, callback: save });

  // đóng tab hoặc tải lại trang
  window.addEventListener("pagehide", save);
  scene.events.once("shutdown", () =>
    window.removeEventListener("pagehide", save),
  );

  // ESC: lưu rồi về menu
  scene.input.keyboard!.once("keydown-ESC", () => {
    save();
    scene.scene.start("MainMenuScene");
  });
}
