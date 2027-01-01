import * as Phaser from "phaser";

const SAVE_KEY = "tot-save";

// ô 0 là tự động lưu, ô 1-3 là lưu tay
export const SLOTS = [1, 2, 3];
const keyOf = (slot: number) => (slot === 0 ? SAVE_KEY : `${SAVE_KEY}-${slot}`);

const MAP_NAMES: Record<string, string> = {
  GameScene: "Rừng",
  TownScene: "Thành",
  CastleScene: "Lâu đài", // đổi theo key thật, không có thì xóa
};

export interface SaveData {
  scene: string;
  x: number;
  y: number;
  gatePass?: unknown;
  time?: number;
}

export function loadSave(slot = 0): SaveData | null {
  try {
    const data = JSON.parse(localStorage.getItem(keyOf(slot)) ?? "null");
    return data?.scene ? data : null;
  } catch {
    return null;
  }
}

export function saveGame(
  scene: Phaser.Scene,
  player: { x: number; y: number },
  slot = 0,
) {
  if (scene.cameras.main.fadeEffect.isRunning) return; // đang chuyển map

  const data: SaveData = {
    scene: scene.scene.key,
    x: Math.round(player.x),
    y: Math.round(player.y),
    gatePass: scene.registry.get("gatePass"),
    time: Date.now(),
  };
  localStorage.setItem(keyOf(slot), JSON.stringify(data));
}

export function autoSave(
  scene: Phaser.Scene,
  player: { x: number; y: number },
) {
  const save = () => saveGame(scene, player);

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

export function describeSave(slot: number) {
  const name = slot === 0 ? "Tự động" : `Ô ${slot}`;
  const data = loadSave(slot);
  if (!data) return `${name}: trống`;

  const map = MAP_NAMES[data.scene] ?? data.scene;
  const time = data.time ? new Date(data.time).toLocaleString("vi-VN") : "";
  return `${name}: ${map}  ${time}`;
}
