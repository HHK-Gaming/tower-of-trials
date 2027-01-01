# Tower of Trials: Hướng phát triển game

Soạn ngày 01/01/2027, dựa trên bảng Trello của nhóm

## Hướng đi chính

Trong 4 tuần, nhóm nên làm một **bản demo 15 tầng (3 khu vực, 3 Boss) chơi trọn vẹn trên trình duyệt**, thay vì làm dở cả 50 tầng. Hệ thống vẫn thiết kế cho 50 tầng, nên phần còn lại sau này chủ yếu là thêm dữ liệu.

Hiện dự án đã có FloorData (tên tầng, vị trí quái) và phần đầu của việc chuyển từ GameScene.ts sang TownScene.ts (cả hai là khu an toàn, chưa có map đánh quái). Mốc 15 tầng là đề xuất, nhóm cần chốt.

Vòng chơi cốt lõi: nhận quest ở Guild → vào tháp đánh quái → trả quest nhận tiền → nâng cấp vũ khí → lên tầng cao hơn.

## Ba tính năng trọng tâm

- **Kho đồ:** chứa vũ khí, giáp, phụ kiện, thuốc và đá nâng cấp; cho phép trang bị, tháo và dùng vật phẩm.
- **Nâng cấp vũ khí:** tốn tiền và đá nâng cấp, mỗi cấp tăng sát thương. Đề xuất tối đa +5, bản đầu luôn thành công.
- **Quest từ Guild:** Guild đặt trong TownScene. Người chơi nhận quest diệt đủ số quái, quay về trả quest để nhận tiền.

```ts
interface Quest {
  id: string;
  enemyType: string;
  required: number;
  progress: number;
  rewardGold: number;
  status: 'available' | 'active' | 'done' | 'claimed';
}
```

## Nền tảng kỹ thuật

Công nghệ: Phaser 4, TypeScript, Vite, lưu bằng LocalStorage.

| Thư mục | Chứa gì | Phụ trách chính |
| --- | --- | --- |
| scenes | Boot, MainMenu, Game, Town, Tower, UI | TV2, TV3 |
| entities | Player, Enemy, Boss, NPC | TV1, TV2 |
| systems | Combat, Skill, Floor, Inventory, Quest, Save | Theo từng hệ thống |
| data | Tầng, quái, Boss, vật phẩm, hội thoại, quest | TV2, TV3 |
| ui | HUD, túi đồ, shop, hội thoại | TV3 |
| config | Hằng số, thông số cân bằng | Cả nhóm |

Bốn nguyên tắc nên giữ từ đầu:

- GameScene và TownScene là khu an toàn. Một TowerScene dùng chung cho mọi tầng đánh quái, Floor Manager đọc dữ liệu để dựng từng tầng.
- Quái, Boss, vật phẩm và tầng khai báo trong data, không viết cứng trong code.
- Toàn bộ tiến trình nằm trong một đối tượng GameState. Save/Load chỉ lưu và đọc đối tượng này.
- UIScene không sửa trực tiếp Player. Hai bên trao đổi qua sự kiện, ví dụ `hp-changed`, `gold-changed`, `enemy-killed`.

## Việc cần chốt trước khi code

Nên dành 02–03/01 để cả nhóm thống nhất các điểm này, vì cả ba người đều phụ thuộc vào chúng.

- **Cấu trúc dữ liệu chung:** GameState, FloorData, EnemyData, ItemData.
- **Hình phạt khi chết:** mất bao nhiêu vàng, có giữ EXP và vật phẩm không. Trello để ở tuần 4, nhưng Death & Respawn cần nó từ tuần 3. Đề xuất: mất 20% vàng, giữ EXP và vật phẩm.
- **Hồi sinh trước Boss đầu tiên:** đề xuất quay về tầng 1.
- **Di chuyển:** đề xuất 8 hướng, chuẩn hóa vector để đi chéo không nhanh hơn.
- **Kích thước:** độ phân giải, kích thước tile và sprite. Dùng hình khối tạm cho đến khi có art.

Ví dụ khung dữ liệu tầng:

```ts
export interface FloorData {
  name: string;
  enemies: { x: number; y: number; type?: string }[];
  boss?: string; // chỉ có ở tầng 5, 10, 15...
}
// Số tầng = vị trí trong mảng + 1
// Khu vực = Math.ceil(số tầng / 5)
```

## Lộ trình 4 tuần

### Tuần 1 (04–10/01): Nền móng

- Ngày đầu: khởi tạo dự án, BootScene chạy được, bảo vệ nhánh main.
- TV1: di chuyển, va chạm, đánh thường, né, máu và trạng thái.
- TV2: quái đuổi và đánh, Floor Manager tải tầng từ dữ liệu.
- TV3: MainMenu, HUD thanh HP và MP.
- **Đạt khi:** vào game từ menu, giết hết quái và sang được tầng 2.

### Tuần 2 (11–17/01): Vòng RPG

- TV1: EXP, level, kỹ năng, hiệu ứng trang bị, nâng cấp vũ khí.
- TV2: biến thể quái (cận chiến, đánh xa, lao tới), quest săn quái của Guild và đếm tiến độ.
- TV3: túi đồ trước, sau đó hội thoại và Quest UI. Túi đồ đang là P1 nhưng mốc tuần 2 (P0) cần dùng trang bị, nên làm như P0.
- **Đạt khi:** giết quái, lên cấp, mặc đồ thấy chỉ số đổi, dùng được kỹ năng, trả quest nhận tiền và nâng cấp được vũ khí.

### Tuần 3 (18–24/01): Tháp và Boss

Đây là tuần nặng nhất, nên làm theo thứ tự:

1. Save/Load và checkpoint.
2. Boss Thủ lĩnh Goblin ở tầng 5.
3. Chết và hồi sinh.
4. Dữ liệu 15 tầng đầu, khai báo khung cho 50 tầng.
5. Shop Marcus.
6. The Wanderer: chỉ xuất hiện ngẫu nhiên khi đang combat, tạm dừng trận khi giao dịch, cho phép từ chối.

**Đạt khi:** chơi đến tầng 5, hạ Boss, tải lại đúng checkpoint.

### Tuần 4 (25–31/01): Phát hành

- 25–27/01: Boss Người Khổng Lồ Đá và Kỵ Sĩ Tử Thần, nội dung tầng 6–15, cốt truyện.
- 28/01: ngừng thêm tính năng.
- 29–31/01: cân bằng, kiểm thử theo tiêu chí nghiệm thu, build, deploy, viết README.

## Chia lại việc

Theo Trello (không tính thẻ chung và backlog), TV1 có 6 thẻ, TV2 và TV3 mỗi người 9 thẻ. TV1 chỉ có 1 thẻ ở tuần 3 và không có thẻ riêng ở tuần 4, nên có thể:

- Nhận phần đòn đánh và cơ chế của cả 3 Boss, TV2 lo dữ liệu và map.
- Phụ trách cân bằng chiến đấu ở tuần 4.

## Quy trình làm việc

- Giữ ba nhánh `feature/player`, `feature/world`, `feature/ui`; mọi thay đổi vào main qua Pull Request có người review.
- Merge ít nhất 2–3 lần mỗi tuần, không dồn đến Chủ nhật.
- Một việc chỉ xong khi chạy được trên main và không làm hỏng tính năng cũ.

## Rủi ro và thứ tự cắt giảm

Nếu trễ tiến độ, cắt lần lượt:

1. Nhiệm vụ phụ ngoài quest săn quái của Guild.
2. Nội dung riêng cho tầng 6–15 (tái sử dụng map, đổi quái).
3. Boss 3, sau đó Boss 2.

Không cắt: kho đồ, nâng cấp vũ khí, quest Guild, chiến đấu, level và trang bị, 1 Boss hoàn chỉnh, Marcus, The Wanderer, save/load, chết và hồi sinh. Đây là các tiêu chí nghiệm thu.

Hiệu ứng và âm thanh đang ở backlog. Vẫn nên thêm phản hồi tối thiểu khi đánh trúng (nháy màu, đẩy lùi) để combat dễ cảm nhận.

## Sau bản demo

Hoàn thiện 7 Boss còn lại (Nữ Hoàng Băng đến Kẻ Kiến Tạo Tháp), mở đủ 50 tầng, thêm quái, hiệu ứng, nhạc nền và âm thanh.
