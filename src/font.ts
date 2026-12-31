export const FONT = '"Alegreya", "Times New Roman", serif';

// Tải font xong rồi mới chạy game, nếu không chữ vẽ bằng font cũ
export async function loadFont() {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=Alegreya:wght@500;700&display=swap";
  const loaded = new Promise((resolve) => {
    link.onload = link.onerror = resolve;
  });
  document.head.appendChild(link);
  await loaded;

  const sample = "Kho đồ Lưu Hướng dẫn Ắ Ệ ữ";
  await Promise.allSettled([
    document.fonts.load('500 18px "Alegreya"', sample),
    document.fonts.load('700 18px "Alegreya"', sample),
  ]);
}
