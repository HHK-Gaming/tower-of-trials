import * as Phaser from "phaser";
import { FONT } from "./font.js";
import type { Stats } from "./types/index.js";

// chỉ số tạm, sau này lấy từ nhân vật
const STATS: Stats = {
  hp: 100,
  maxHp: 100,
  mp: 50,
  maxMp: 50,
  attack: 10,
  speed: 200,
};

const GOLD = 0xc9a24a;
const BRONZE = 0x6b4f2a;
const DARK = 0x0f0a07;

type Tab = "equip" | "skill" | "item" | "other";
type EquipGroup = "armor" | "weapon" | "boots" | "misc";
type ItemGroup = "material" | "potion";

interface Item {
  name: string;
  short: string; // chữ hiện tạm trong ô, sau này thay bằng icon
  tab: Tab;
  group?: EquipGroup | ItemGroup;
  count?: number;
}

// đồ mẫu để thử các tab, sau này thay bằng túi đồ thật
const ITEMS: Item[] = [
  { name: "Giáp da", short: "Giáp", tab: "equip", group: "armor" },
  { name: "Kiếm sắt", short: "Kiếm", tab: "equip", group: "weapon" },
  { name: "Giày vải", short: "Giày", tab: "equip", group: "boots" },
  { name: "Nhẫn đồng", short: "Nhẫn", tab: "equip", group: "misc" },
  { name: "Sách kĩ năng", short: "Sách", tab: "skill", count: 1 },
  { name: "Đá cường hoá", short: "Đá", tab: "item", group: "material", count: 12 },
  { name: "Thuốc hồi máu", short: "HP", tab: "item", group: "potion", count: 5 },
  { name: "Thuốc hồi mana", short: "MP", tab: "item", group: "potion", count: 3 },
  { name: "Thư cũ", short: "Thư", tab: "other", count: 1 },
];

// cây kĩ năng: x tính từ giữa bảng, y tính từ mép trên
const SKILLS = [
  { id: "base", name: "Cơ bản", x: 0, y: 118, parent: "", unlocked: true },
  { id: "slash", name: "Chém", x: -140, y: 182, parent: "base", unlocked: true },
  { id: "guard", name: "Đỡ đòn", x: 0, y: 182, parent: "base", unlocked: false },
  { id: "dash", name: "Lướt", x: 140, y: 182, parent: "base", unlocked: false },
  { id: "spin", name: "Chém xoay", x: -140, y: 246, parent: "slash", unlocked: false },
  { id: "shield", name: "Khiên phép", x: 0, y: 246, parent: "guard", unlocked: false },
  { id: "blink", name: "Dịch chuyển", x: 140, y: 246, parent: "dash", unlocked: false },
];

const TABS: [Tab, string][] = [
  ["equip", "Trang bị"],
  ["skill", "Kĩ năng"],
  ["item", "Vật phẩm"],
  ["other", "Khác"],
];

// nhớ tab đang xem khi đóng rồi mở lại
let tab: Tab = "equip";
let equipGroup: EquipGroup = "armor";
let itemGroup: ItemGroup = "material";

export function buildInventory(
  scene: Phaser.Scene,
  cx: number,
  cy: number,
  frame: (x: number, y: number, w: number, h: number) => Phaser.GameObjects.Graphics,
  onClose: () => void,
): Phaser.GameObjects.GameObject[] {
  const root = scene.add.container(0, 0);
  const left = cx - 240;
  const top = cy - 250;

  const text = (x: number, y: number, value: string, color = "#f1d9a0", size = 15) => {
    const t = scene.add
      .text(x, y, value, {
        fontFamily: FONT,
        padding: { y: 3 },
        fontSize: `${size}px`,
        color,
      })
      .setOrigin(0.5);
    root.add(t);
    return t;
  };

  const box = (x: number, y: number, w: number, h: number, fill = DARK, line = BRONZE) => {
    const rect = scene.add
      .rectangle(x, y, w, h, fill, 0.97)
      .setOrigin(0)
      .setStrokeStyle(2, line);
    root.add(rect);
    return rect;
  };

  // nút dùng cho tab và bộ lọc, nút đang chọn thì sáng lên
  const button = (x: number, y: number, w: number, label: string, active: boolean, onClick: () => void) => {
    const rect = box(x, y, w, 30, active ? 0x4a1c14 : DARK, active ? GOLD : BRONZE)
      .setInteractive({ useHandCursor: true })
      .on("pointerdown", onClick);
    if (!active) {
      rect
        .on("pointerover", () => rect.setFillStyle(0x3a2814))
        .on("pointerout", () => rect.setFillStyle(DARK, 0.97));
    }
    text(x + w / 2, y + 15, label, active ? "#ffffff" : "#c9b283");
  };

  const render = () => {
    root.removeAll(true);
    root.add(frame(left, top, 480, 500));
    text(cx, top + 25, "⚜ KHO ĐỒ ⚜", "#ffd166", 20);
    text(left + 454, top + 25, "✕", "#f1d9a0", 20)
      .setInteractive({ useHandCursor: true })
      .on("pointerdown", onClose);

    TABS.forEach(([id, label], i) => {
      button(left + 18 + i * 112, top + 48, 108, label, tab === id, () => {
        tab = id;
        render();
      });
    });

    // dòng tên đồ khi rê chuột, tạo trước để các ô dùng chung
    const info = text(cx, top + 482, "", "#ffd166", 13);

    const slot = (x: number, y: number, item?: Item) => {
      const rect = box(x, y, 46, 46).setInteractive();
      rect
        .on("pointerover", () => {
          rect.setFillStyle(0x3a2814).setStrokeStyle(2, 0xffd166);
          info.setText(item?.name ?? "");
        })
        .on("pointerout", () => {
          rect.setFillStyle(DARK, 0.97).setStrokeStyle(2, BRONZE);
          info.setText("");
        });
      if (!item) return;
      text(x + 23, y + 21, item.short, "#ffffff", 13);
      if (item.count) text(x + 35, y + 36, `${item.count}`, "#ffd166", 11);
    };

    // lưới 9 cột, đồ được xếp lần lượt từ ô đầu
    const grid = (y: number, rows: number, list: Item[]) => {
      for (let i = 0; i < rows * 9; i++) {
        slot(left + 24 + (i % 9) * 48, y + Math.floor(i / 9) * 48, list[i]);
      }
    };

    const inTab = ITEMS.filter((item) => item.tab === tab);

    if (tab === "equip") {
      // 4 ô mặc đồ mỗi bên nhân vật
      for (let i = 0; i < 4; i++) {
        slot(left + 24, top + 92 + i * 48);
        slot(left + 226, top + 92 + i * 48);
      }
      box(left + 76, top + 92, 144, 190, DARK, GOLD);
      const hero = scene.add.image(left + 148, top + 187, "player");
      hero.setScale(Math.min(170 / hero.height, 120 / hero.width));
      root.add(hero);

      const rows: [string, string][] = [
        ["Máu", `${STATS.hp}/${STATS.maxHp}`],
        ["Mana", `${STATS.mp}/${STATS.maxMp}`],
        ["Tấn công", `${STATS.attack}`],
        ["Tốc độ", `${STATS.speed}`],
        ["Chỉ số ẩn", "???"],
      ];
      rows.forEach(([name, value], i) => {
        const y = top + 92 + i * 38;
        const hidden = value === "???";
        box(left + 280, y, 176, 36, DARK, hidden ? 0x7b4fa6 : BRONZE);
        text(left + 290, y + 18, name, hidden ? "#b98be0" : "#c9b283").setOrigin(0, 0.5);
        text(left + 446, y + 18, value, hidden ? "#b98be0" : "#ffffff").setOrigin(1, 0.5);
      });

      const groups: [EquipGroup, string][] = [
        ["armor", "Giáp"],
        ["weapon", "Vũ khí"],
        ["boots", "Giày"],
        ["misc", "Khác"],
      ];
      groups.forEach(([id, label], i) => {
        button(left + 24 + i * 109, top + 292, 103, label, equipGroup === id, () => {
          equipGroup = id;
          render();
        });
      });
      grid(top + 330, 3, inTab.filter((item) => item.group === equipGroup));
    } else if (tab === "skill") {
      // nửa trên: cây kĩ năng, vẽ đường nối trước rồi mới vẽ ô
      const lines = scene.add.graphics();
      root.add(lines);
      for (const skill of SKILLS) {
        const parent = SKILLS.find((s) => s.id === skill.parent);
        if (!parent) continue;
        lines.lineStyle(3, skill.unlocked ? GOLD : BRONZE);
        lines.lineBetween(cx + parent.x, top + parent.y, cx + skill.x, top + skill.y);
      }
      for (const skill of SKILLS) {
        const x = cx + skill.x;
        const y = top + skill.y;
        box(x - 17, y - 17, 34, 34, skill.unlocked ? 0x4a1c14 : DARK, skill.unlocked ? GOLD : BRONZE);
        text(x, y, skill.unlocked ? "★" : "🔒", "#ffd166", 14);
        text(x, y + 27, skill.name, skill.unlocked ? "#ffffff" : "#c9b283", 12)
          .setBackgroundColor("#1b120c");
      }

      // nửa dưới: vật phẩm dùng cho kĩ năng
      root.add(scene.add.rectangle(cx, top + 292, 432, 2, BRONZE));
      text(cx, top + 310, "Vật phẩm kĩ năng", "#c9b283");
      grid(top + 326, 3, inTab);
    } else if (tab === "item") {
      const groups: [ItemGroup, string][] = [
        ["material", "Vật liệu cường hoá"],
        ["potion", "Thuốc"],
      ];
      groups.forEach(([id, label], i) => {
        button(left + 24 + i * 218, top + 92, 212, label, itemGroup === id, () => {
          itemGroup = id;
          render();
        });
      });
      grid(top + 134, 5, inTab.filter((item) => item.group === itemGroup));
      text(cx, top + 392, "Thanh đồ nhanh", "#c9b283");
      grid(top + 408, 1, []);
    } else {
      grid(top + 100, 7, inTab);
    }

    // chữ tên đồ luôn nằm trên cùng
    root.bringToTop(info);
  };

  render();
  return [root];
}
