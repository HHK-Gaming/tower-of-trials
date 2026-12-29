Để **Tower of Trials** trở thành một game RPG có chiều sâu, mình đề xuất bổ sung một hệ sinh thái hoàn chỉnh gồm: NPC, khu vực giao dịch, trang bị, cường hóa, chế tạo, linh hồn, sủng thú, nhiệm vụ, vật phẩm và kinh tế trong game.

Mục tiêu là người chơi không chỉ leo tháp và đánh Boss, mà còn có động lực thu thập trang bị, phát triển sức mạnh, xây dựng lối chơi và tương tác với các nhân vật trong thế giới.

# **TOWER OF TRIALS – RPG GAME DESIGN DOCUMENT (GDD)**

[放置系RPG『ダンジョンファンタジー：放置ほっこりタイム』リリース。仲間を捕獲・孵化・育成・進化・合体してダンジョン攻略 | Game\*Spark - 国内・海外ゲーム情報サイト](https://images.openai.com/static-rsc-4/E7EMgTrMP0u-5BDPf0EOEZFhD8NFblvjr6GPM_pRVutbXt2SI5JFk_keLMfPt1Bae3RM84JdpuunkgS42rsNnmowtEltRcw_tm-T4DqPFFNXlyl-gr_alHbOf66y5AQS1WwqIsbcwwxNeQjPwU_ASI7_shr7CqDohhX0NHXl3QE?purpose=inline)

[Pixel Blacksmith House Interior and Exterior Assets - CraftPix.net](https://images.openai.com/static-rsc-4/v44DLpOgqJUodp9b_j_EfpSDqNyibX0yTOF1Et7hgqdjKPj3RnEVkFAZgHPG918_AxzEI7DcBYD4wCrX_Jwxz0rgRdEduN753cKtUmFgTnNu_mjNXz3Oq1XgjtlOQfOTFolhy_Jf3dRCLABxDqG7dDfDV7dCfRJalyJ2liOzgfU?purpose=inline)

[Realm of Ink, a Chinese Ink-Painted Action Roguelike Game, Launches on May 26 - next2p](https://images.openai.com/static-rsc-4/L8yMIzGGSKiZHovXcHAz3Kb8jZguaUE2UY_oTdADfnOi9ab5nCEV82THHU-Uh_PFyrRRHtVj8lnnvTwkR0lTvwxpqQPVvw6gCZ7uju-t9hxPeOhNhsqvO8QbY-R-9LSIZZNFxNduX2jJVrqQzeNk6to32y4E6rs7WUdH-U1qpxc?purpose=inline)

18

RPG Systems

50 Floors

10 Bosses

NPC & Quests

Equipment Progression

**Quy ước về tính xác thực:** Những cái tên NPC, trang bị, tỷ lệ cường hóa, chỉ số và cơ chế bên dưới là đề xuất thiết kế mới cho dự án, không phải dữ liệu của một game đã tồn tại. Các con số cân bằng là giá trị khởi điểm để Playtest, không phải thông số đã được kiểm chứng.

Mình giữ cấu trúc 50 tầng, 10 khu vực và 10 Boss đã đề xuất. Phần chiến đấu được thiết kế theo hướng RPG có thể áp dụng cho cả Action RPG hoặc Turn-based RPG; không mặc định rằng nhóm đã chốt kiểu chiến đấu.

# **PHẦN I. HỆ THỐNG NPC VÀ KHU VỰC**

## **1. Khu vực trung tâm – Adventurer's Haven**

Đây là căn cứ của những nhà thám hiểm nằm ở chân tháp.

Người chơi có thể trở về đây để mua bán, nâng cấp, chế tạo, nhận nhiệm vụ và chuẩn bị cho hành trình tiếp theo.

[ソード・ワールド2.5リプレイ モノクロマティカ「境界の彼方へ」｜DKP](https://images.openai.com/static-rsc-4/2bD54stwu6ZKm0_nz1oDtXRK-kgxgXc_8uQF-HZUsrEzPjYoPz1Qn5ZMOGHi6wx1jcevorv6G1Py6hoSd5PPyEWvImgsW8Rbhd37h3S64MyOjxtoJxtnA_VPDAqsY7htmOlLw_kKPp9vBRTWt2BHOLSBTTpPqzwQZWN_etigerE?purpose=inline)

[Pixel Blacksmith House Interior and Exterior Assets - CraftPix.net](https://images.openai.com/static-rsc-4/v44DLpOgqJUodp9b_j_EfpSDqNyibX0yTOF1Et7hgqdjKPj3RnEVkFAZgHPG918_AxzEI7DcBYD4wCrX_Jwxz0rgRdEduN753cKtUmFgTnNu_mjNXz3Oq1XgjtlOQfOTFolhy_Jf3dRCLABxDqG7dDfDV7dCfRJalyJ2liOzgfU?purpose=inline)

[Moonlighter Alternatives: More Dungeon Looting and Shopkeeping - G2A News](https://images.openai.com/static-rsc-4/aK38ibVZtHrcQt5eFweOpjogLxAOfiu95EBlqk5muFwewZAC8IA1WgaObLUU3xaFBCAyclPidsGUq6n57a9O1dGra2T92ZhWYW6IJ4grGjYPqhunYIVfoci5UUAT41jlXWHXX4y13A9dIZEO3URuoJSekzPuILbnrRIk-J6CqOw?purpose=inline)

15

### **Cấu trúc căn cứ**

| Khu vực            | Chức năng                             |
| ------------------ | ------------------------------------- |
| Adventurer Guild   | Nhiệm vụ, thông tin tháp, phần thưởng |
| Merchant Shop      | Mua bán trang bị và vật phẩm          |
| Blacksmith Forge   | Cường hóa, chế tạo, tháo dỡ           |
| Rune Workshop      | Khảm ngọc và phù phép                 |
| Soul Sanctuary     | Nâng cấp linh hồn                     |
| Beast Tamer's Den  | Nuôi dưỡng và tiến hóa sủng thú       |
| Alchemy Laboratory | Chế tạo bình thuốc                    |
| Storage House      | Kho đồ và quản lý vật phẩm            |
| Archive Library    | Cốt truyện, quái vật, Boss, tư liệu   |

**Thiết kế quan trọng:** Không nên bắt người chơi phải đi bộ về căn cứ sau mỗi tầng. Các khu vực nghỉ được mở khóa sau những mốc Boss sẽ cung cấp một số dịch vụ cơ bản. Những tính năng nâng cao vẫn được thực hiện tại căn cứ chính.

## **2. Danh sách NPC chính**

Mình đề xuất 10 NPC, mỗi nhân vật có vai trò và chức năng riêng.

[Blond Villager Woman Portrait - Pixelart / Pixel Art sprite Young Woman Bust RPG fantasy Medieval Visual Novel by CaptainSkolot](https://images.openai.com/static-rsc-4/JIzB55GomWlWgjN-BaoRZvPf0E09pEjwCMWOp5Ifd4fpd3NyBiw80cOAPqc3i8hpBiKBSbzFmmadS622tU496pE4lKujhakBxwxxl5Z5ym0xEMzPoUt-cRnPoUlzQMFZseqFu2FhWUQ9rQg58nzP2Yhuwyn_rnoWZ1POvQSP-VI?purpose=inline)

**01. Elena – Người dẫn đường**

Story NPC

- Giới thiệu cốt truyện và các khu vực.
- Cung cấp nhiệm vụ chính.
- Giải thích cơ chế của những tầng mới.
- Mở khóa thông tin về Boss.
- Đồng hành trong các sự kiện quan trọng.

[Unsupported client – Canva](https://images.openai.com/static-rsc-4/sknnHuVJoZKEcy9e7ylW730WMENwMuvN51DQYTOXsm4Ww6pr36k3wSAOnd_YdTkDjBO74fu8mIwG_sNr08nKojk3TnHUHOpu6nfWzbCbcoSsjls7R8z2YUQGwV1PLRb3bvww67bHJ5XWScvnAqrf4kim12JokkhS0cLEv5eN8VQ?purpose=inline)

**02. Mael – Thương nhân lữ hành**

Merchant NPC

- Mua và bán vật phẩm.
- Bán bình hồi máu, hồi năng lượng.
- Bán nguyên liệu phổ thông.
- Bán trang bị theo tiến trình tầng.
- Mở rộng hàng hóa khi người chơi khám phá khu vực mới.

**Điểm đặc biệt:** Một số vật phẩm hiếm chỉ xuất hiện khi người chơi đạt mốc tầng nhất định.

[Hammer & Steel: idle business](https://images.openai.com/static-rsc-4/CQZUps_uDGxCJk2488-vajDj-qBCZZ4j2X1jKeP6b-L-jJDGAvRuTUTl4rmop7em7kAyNwWSdvNnkiNnMG8-bBcgF_n1xv1jT90xy260tqAp5Ii0J1Jo_f5MoEeWle36VIfJ-wotbhJJLpHNWWrdWFsRI9uDD3CK-hb_kcoYl0k?purpose=inline)

**03. Doran – Thợ rèn**

Blacksmith NPC

- Cường hóa vũ khí.
- Cường hóa giáp và phụ kiện.
- Chế tạo trang bị từ bản thiết kế.
- Tháo dỡ trang bị thành nguyên liệu.
- Quản lý hệ thống khảm trang bị.

Đây là NPC quan trọng nhất trong vòng lặp phát triển trang bị.

[Runeweaver’s Odyssey - Dungeon Crawler RPG by Jabali AI](https://images.openai.com/static-rsc-4/QDwlyvEjDCRUoMbnhjwm66iCabdjG-r8TSN_paNlY51S6DFvZAYr9RY4HK9r5k81OPgahBJdQvO4dU4tKSomS5tlVMoUTEq6SKAE0o0MT89K87y70s4SMtQVU2EmTcbxr4Tobn0yrDZ01Uh0rqIcrnjC8l-3dXXXXd4WSUZ304g?purpose=inline)

**04. Neris – Pháp sư khắc ấn**

Enchanting NPC

- Phù phép trang bị.
- Gắn thuộc tính nguyên tố.
- Khảm ngọc và Rune.
- Thay đổi một dòng thuộc tính phụ.
- Giải phong ấn trang bị đặc biệt.

Ví dụ: Thêm sát thương Lửa, tăng chí mạng hoặc kháng Băng.

[Shaman old lady and her staff for rituals :: Behance](https://images.openai.com/static-rsc-4/QYIIR0-6LF0iD-ewOeJWaX_2GKmdUm_GJIoviIRKlb6YxjazoZnhk_1gfOUCz74ggFFfzeoy1CP1tlHwUcwQMGGrB3gABJzZGDwPolDJnBOMz8nr_U3ybtHB85-X_kY29gXcdn9QWMHCVbuYjcvvUfHJRWWmljvfKE2Oov6ZBoI?purpose=inline)

**05. Liora – Người giữ linh hồn**

Soul NPC

- Nâng cấp Linh Hồn.
- Thức tỉnh linh hồn.
- Mở khóa kỹ năng linh hồn.
- Kết hợp mảnh linh hồn.
- Giải thích nguồn gốc sức mạnh của các linh hồn trong tháp.

[Monster Sanctuary Legendary Keepers Tier List (Community Rankings) - TierMaker](https://images.openai.com/static-rsc-4/k08CRDgY7a_QTDDaLafUcon8Aa9xb8MwcoSUucW2m6FDddOQbZP2JygUzj5PAlmz5TCqzderfclq9zKOvSAOwF2BIQnDIuTMkzwX6quBspsxLzwuz05Z6Jk4mroZgIXm7ui9zS7p6gov5it7LwPG3Fd4d3RWtvMoM29mzKqQtt4?purpose=inline)

**06. Rusk – Người thuần hóa thú**

Pet NPC

- Thuần hóa sủng thú.
- Ấp trứng thú.
- Tăng cấp và tiến hóa thú.
- Huấn luyện kỹ năng thú.
- Quản lý bộ sưu tập sủng thú.

[torbogrosman on starryai - AI Generated Art - starryai](https://images.openai.com/static-rsc-4/k3WvH33ELxvLyC5JTMUMFCdqqm7VsjqSCvA_GIY3kFJNr8IOsfFGoWQGgHDRizBjdK78lialWmcS5xfJB_D0_Kjwk4he1qsyseSZfni4fGr2vnAmYwSEPnRe-q3sow-AA7AGEAo6ydyfKP_hPI6A6a8EjgcjVYimOtugDS6OkiA?purpose=inline)

**07. Veya – Nhà giả kim**

Alchemy NPC

- Chế tạo bình hồi máu và năng lượng.
- Chế tạo thuốc tăng sức mạnh.
- Chế tạo thuốc kháng nguyên tố.
- Tạo thức ăn cho sủng thú.
- Tổng hợp nguyên liệu từ quái vật.

[泰登 - 鈴蘭之劍WIKI_BWIKI_哔哩哔哩](https://images.openai.com/static-rsc-4/TcKB8UQEuJOLBZU5bo3mLz7TEaVPpUh9snkNFd7ez-bApgxS0qKSOxkIUoUHjecA-bW3OVwdVyjbEdhrnj6nC-Z0-i40gfVSks0_NGO4QbS6qe_gRDvWaD-4H5DF4iqeePSU0nq_F6M7zyvftgjuhGpSS2BHd_DwpGZbAqKv8TE?purpose=inline)

**08. Kael – Hội trưởng Nhà thám hiểm**

Quest NPC

- Nhiệm vụ chính và phụ.
- Nhiệm vụ tiêu diệt quái vật.
- Nhiệm vụ săn Elite.
- Bảng thành tích.
- Phần thưởng theo cột mốc khám phá.

[Wise Wizard Portrait - Pixelart / Pixel Art sprite Old Male Mage Bust RPG fantasy Medieval Visual Novel in Forest by CaptainSkolot](https://images.openai.com/static-rsc-4/pF3cBcCBqrWQrSkLKtEPXkhU4TIJTY0vb-smEvTg9xpUusfKFa9TtlbNYDQG6reZVKJjgjZQLmGfiUD4SGKR21fxH2lYydqlHO8x4yJTtpeb1ceJQ7NEpvV2LJXab4ZjCtu1y6lwCdlkhCAaJYou7tJa6EwI7IxmPwxQrQBosGg?purpose=inline)

**09. Orin – Nhà lưu trữ cổ thư**

Lore NPC

- Lưu trữ thông tin quái vật.
- Lưu trữ thông tin Boss.
- Cung cấp bản đồ khu vực.
- Mở khóa tư liệu lịch sử.
- Thu thập các trang sách cổ và manh mối cốt truyện.

[SolFarmer — Play-to-Earn Solana Mining Game](https://images.openai.com/static-rsc-4/tSQzaZqig2rzZEObNxXGJlK4V_S-2lDbHAkwcWVK5R56tvf4wNU0-89Z-ZsRh3Bl6PKA_eUGDYlnT1AmOfXn4HKYe3r0ThatJRYhfngR4GkvCTlgnBnVHGsR4dCCQggH_O9LBUa6Ng1uikCb9s0RT3e0P4lJjRYWLjXOser7R8k?purpose=inline)

**10. Toma – Người quản lý căn cứ**

Storage NPC

- Lưu trữ trang bị.
- Mở rộng kho đồ.
- Quản lý vật phẩm khóa.
- Quản lý các bộ sưu tập.
- Lưu điểm nghỉ và hỗ trợ chuẩn bị chuyến đi.

### **3. Cơ chế mở khóa NPC**

Không nên cho tất cả NPC xuất hiện ngay từ đầu. Người chơi cần giải cứu hoặc hoàn thành nhiệm vụ để mở rộng căn cứ.

| Mốc tiến trình        | Nội dung mở khóa           |
| --------------------- | -------------------------- |
| Khởi đầu              | Elena, Mael, Kael, Toma    |
| Đánh bại Boss tầng 5  | Doran – Thợ rèn            |
| Đánh bại Boss tầng 10 | Liora – Người giữ linh hồn |
| Đánh bại Boss tầng 15 | Rusk – Người thuần hóa thú |
| Đánh bại Boss tầng 20 | Neris – Pháp sư khắc ấn    |
| Đánh bại Boss tầng 25 | Veya – Nhà giả kim         |
| Đánh bại Boss tầng 30 | Orin – Nhà lưu trữ cổ thư  |

Từ tầng 31 trở đi, các NPC đã mở khóa sẽ có thêm nhiệm vụ, hàng hóa và chức năng nâng cao.

**Lưu ý:** Nếu đây là lần đầu người chơi cần cường hóa hoặc chế tạo, phải cung cấp hướng dẫn và mở khóa Doran đủ sớm. Không nên khóa một cơ chế gameplay quan trọng đến mức người chơi bị thiếu công cụ để vượt qua thử thách.

# **PHẦN II. HỆ THỐNG NHÂN VẬT VÀ TRANG BỊ**

## **4. Character System – Hệ thống phát triển nhân vật**

Nhân vật cần có hai lớp phát triển:

- **Level Progression:** Tăng cấp bằng EXP.
- **Gear Progression:** Tăng sức mạnh thông qua trang bị, cường hóa, Rune, Linh Hồn và sủng thú.

### **Chỉ số nhân vật**

| Chỉ số             | Tác dụng                   |
| ------------------ | -------------------------- |
| HP                 | Điểm sinh mệnh             |
| MP                 | Năng lượng sử dụng kỹ năng |
| ATK                | Sát thương vật lý          |
| MATK               | Sát thương phép thuật      |
| DEF                | Phòng thủ vật lý           |
| MDEF               | Phòng thủ phép thuật       |
| Crit Rate          | Tỷ lệ chí mạng             |
| Crit Damage        | Sát thương chí mạng        |
| Attack Speed       | Tốc độ tấn công            |
| Move Speed         | Tốc độ di chuyển           |
| Cooldown Reduction | Giảm thời gian hồi kỹ năng |
| Element Resistance | Kháng nguyên tố            |

Người chơi nhận một lượng điểm thuộc tính nhất định mỗi khi lên cấp. Các chỉ số còn lại được bổ sung từ trang bị, linh hồn và sủng thú.

## **5. Equipment System – Hệ thống trang bị**

Đề xuất sử dụng 10 vị trí trang bị:

[Shaping Sagas | Play Any TTRPG with an AI Game Master](https://images.openai.com/static-rsc-4/dkq7gRRpTM4hxtX1ZseoLJw27mAtxXsD30ekh-jWv3q8p5vS0AOc2l0O4u0OiRVQCKnsgFCq_gosrtUWSqo6kex3DMWeil_94xzjN8MzZU-ZFCEf-aefhcNeLYgpRahuRm4YYXe7ATBg_SLlEW5ABxNJWDit05mmAnWWfSB37tY?purpose=inline)

[play.shapingsagas.com](https://play.shapingsagas.com/?utm_source=chatgpt.com)

| Vị trí | Trang bị | Chỉ số chính                     |
| ------ | -------- | -------------------------------- |
| 1      | Weapon   | ATK, MATK                        |
| 2      | Off-hand | DEF, kháng phép hoặc chỉ số phép |
| 3      | Helmet   | HP, DEF, MDEF                    |
| 4      | Armor    | HP, DEF                          |
| 5      | Gloves   | ATK, Attack Speed                |
| 6      | Boots    | Move Speed, né tránh             |
| 7      | Necklace | HP, MP, kháng nguyên tố          |
| 8      | Ring 1   | ATK, chí mạng                    |
| 9      | Ring 2   | MATK, hồi phục hoặc phòng thủ    |
| 10     | Relic    | Thuộc tính đặc biệt              |

Off-hand có thể là khiên hoặc vật phẩm hỗ trợ phép thuật. Relic được mở khóa ở giai đoạn tiến triển sau, để tránh quá nhiều hệ thống cùng lúc.

### **5.1. Các loại vũ khí**

Mình đề xuất 7 nhóm vũ khí. Mỗi nhóm định hình một phong cách chơi, thay vì bắt buộc nhân vật phải chọn một class cố định ngay từ đầu.

[Pixel Art 8 bit Sword Video Game Weapon Item Icon](https://images.openai.com/static-rsc-4/X6i8jHmDKqJ3arzfwnPytj7B0lmkOOc9kAg7-9uEbSEPquU_lGW84oZ4v2LwlWqJWZRSvVcjoplbyJXAiz0jXMcFA_an2_70bivCxG5IzaBgsj3WElXs2kyrdBUGKG2WH6J3FqA1pofQ7iz1gB3XPZU8Y3sLkqLC_J4yLHwaoVmKQm29BLpecNTmSWL8lHIf?purpose=inline)

**Kiếm đơn – One-handed Sword**

Lối chơi cân bằng, tốc độ và sát thương trung bình. Có thể sử dụng khiên.

Kỹ năng đề xuất: Sword Slash, Parry, Blade Wave.

[Pixilart - Dragon Slayer - Berserk by MinatoF1](https://images.openai.com/static-rsc-4/mvgTqW5WnC90qxz3khvTrrEBd_8NQC3ryUm-Wx28Xxu8r-C2UyhJFQiSJpSr0EDr-nYk46CWb4MsYDl4TgEFZhf1l80iEHaJco9OgrsKCC7O6FcvZo4ug6iPZo5sUS8MkrcyjQS7rExZPn00k5u6fCNb7aq2WQPfc6kRBoJPk7c?purpose=inline)

**Đại kiếm – Greatsword**

Sát thương cao, tầm đánh rộng nhưng tốc độ chậm.

Kỹ năng: Heavy Strike, Whirlwind, Earth Splitter.

[Plater Nameplates - World of Warcraft Addons - CurseForge](https://images.openai.com/static-rsc-4/CP9CAzDSo9sSeqRm7f2aNdZ_1qlBwMYg754I5dPlj8Q8V3xvjKrVTWSBoD09vSIkVTJTwfrL6tKLQ0V0YBarve0UDvCf6xuGO7dNpMmRJ86nMqcAWRPbAaqDqYxNhrShKtl9qzyOK-ERssifRVGcOhQdqAss-98PylRZ112KH5g?purpose=inline)

**Song đao – Dual Daggers**

Tốc độ tấn công cao, thiên về chí mạng và né tránh.

Kỹ năng: Backstab, Shadow Dash, Rapid Cuts.

[pixel art, item, video game icon, gae bolg spear,...\<!-- --> - \<!-- -->FluxPro.art](https://images.openai.com/static-rsc-4/mvq6_u54R3e8DXVYXLjBWgXpoJtE_yr2gL51KT0B5Mvp7et4JvONr5eaMGoVLtlZXFbwRJcubkf0iZs1UW03oZ7Tw9Xj4jsCZSZfD71ye5cD8ynP47nXGQctxI7WFgOZp46P8wxFBiYI5jZMjwb5C4_-7ml_sqdlfUFfszU6uH0?purpose=inline)

**Thương – Spear**

Tầm đánh dài, đâm xuyên và kiểm soát khoảng cách.

Kỹ năng: Piercing Thrust, Spear Sweep, Impale.

[Pixel art archer bow and arrow vector icon for 8bit game](https://images.openai.com/static-rsc-4/HN6Av8FykryxLE4YiCQtdpDen9IjznhK17rq_Tmp2gbdmd45RPOnL2RF2P7ZxF8po9kL37rKLdqbupI84OERt4qR4ZsQnJnXmmwvY4bkz0B5JvK7i_7KK_1XZooVd05R0DpF0P55ZPtd1lLDlVkqQTNG2o2XD8AjkbdjT4bwolS0xzXutw15l2Gx_2CV7KkF?purpose=inline)

**Cung – Bow**

Tấn công tầm xa, linh hoạt, gây sát thương liên tục.

Kỹ năng: Multi Shot, Piercing Arrow, Rain of Arrows.

[Habit Tracker RPG](https://images.openai.com/static-rsc-4/iKIWo1ilbSqTDIJE49iA74j3csOY3t3uHN9luthRCHkDSNyDYkvTPCOreInV71i5eDo0Vo9WdfEWVEWGEGD-JsNwVYAmqmZN8wnl46L10h-A4yAIE3kfWl0ZZYKXo7tehTxGilZXpMDfv9LZ5pzfrhw69y5z4bee0EEAVRnikLw?purpose=inline)

**Trượng – Staff**

Sát thương phép, sử dụng nguyên tố và hiệu ứng diện rộng.

Kỹ năng: Fireball, Frost Nova, Lightning Chain.

[Bookmark manager for the wizards 🧙 | Grimoire](https://images.openai.com/static-rsc-4/hliv9lVmNbi6yT51w3NA9UtSBaEMdkEcgvsGY8n9eEB4Stxi9S82r9HcuHGQVF7xvSL12wY0Zo6R2jm-87tWlo7avktPftM2Q_qGYUeEw0CYLQjMAZHIEvpEM0tuLT1S9tPGKXAtWTyJTuQbElqSdv4nq2QO1HUmoLiCRDsMOB0?purpose=inline)

**Sách phép – Grimoire**

Thiên về triệu hồi, hỗ trợ và khống chế.

Kỹ năng: Spirit Summon, Arcane Bind, Mana Shield.

**Cơ chế đề xuất:** Người chơi có thể thay đổi vũ khí để thay đổi lối chơi. Kỹ năng chiến đấu phụ thuộc vào loại vũ khí đang trang bị. Cách này tạo nhiều hướng xây dựng nhân vật mà không cần triển khai hệ thống class phức tạp.

### **5.2. Các loại giáp**

Chia thành 3 hướng:

| Loại giáp    | Đặc điểm                     | Phù hợp         |
| ------------ | ---------------------------- | --------------- |
| Light Armor  | Nhẹ, tăng tốc độ và né tránh | Song đao, cung  |
| Medium Armor | Cân bằng công thủ            | Kiếm, thương    |
| Heavy Armor  | HP và phòng thủ cao          | Đại kiếm, khiên |

Các bộ giáp có thể chia theo khu vực:

[森の守護者の男性ファンタジー服｜AI百科「シンテリ」で調べる語句・イラスト](https://images.openai.com/static-rsc-4/hgfIQq4iiKPFnH9Dkedh_RWFIxs56IKeFcYk8TbWR7ZJkOE3WEc-SasbGw-HlqwzWF_gCTQRZfYZlzNK0etC1XdRaPbTpHmRDDmmbZtl9mXR_dARFMeTktZNe_TvijlumZ6xp5bzW6FONop2t7rSeLv7YwjeZc4MgOvm8pUeijU?purpose=inline)

**Forest Ranger Set**

Giáp da rừng – Tăng tốc độ và chí mạng.

[Pixel Art Medieval Midjourney Prompt | PromptBase](https://images.openai.com/static-rsc-4/WvvxecFHY05tL30BO-2jXQ9CyXEJEjdxQgvXI2syaHvyJbYW0M-FL_RsyUHI1DWU-ZAQo4UfSiVWkTYCokoOes4KR9QbMO6MF7z07Gtp7nBXGX9BLE3oBImqkPvmdEqwPdtlSMDmcOZVJjrSTnNlpRmCti7vp3W09Um_Zb_Q4TY?purpose=inline)

**Iron Guardian Set**

Giáp sắt – Tăng HP và phòng thủ.

[攻略](https://images.openai.com/static-rsc-4/igNa1q-06GF4OPq9FP9GocJI7tswdB86qnrmkej4SFNpSLUADzecKZHDbcc9k9i0BC5A18rHGwfJFzfmMwC-xXgWDd5vZKQUO5pGyp9_EJtOQMr8HBgsRgXoQHovtrpuqLr8GUESwAR6Bqzqv_GiNQ4h6potNCrdU-CRDloLUWg?purpose=inline)

**Frost Mage Set**

Giáp phép – Tăng MATK và kháng Băng.

[October 2016: AQWorlds - Design Notes](https://images.openai.com/static-rsc-4/dwqtYfNF9j_bSgZxgWjnR2jm4t2HfCh3hkSfZWbmsykoze3mt1C-RKCWUD1UBtw7CUUefkOz_h2RQg_mYzF0JCkhqUy0LWpuy8yNOaS6hB7xDyqpMgpb4HFbzzNXdUAKZQCXpBofUPoPj5owd2WAR5eCvg4xgPTnDQN2B8h-I3Y?purpose=inline)

**Dragon Knight Set**

Giáp Rồng – Tăng sát thương và kháng Lửa.

### **5.3. Phụ kiện**

Không nên chỉ tập trung vào vũ khí và giáp. Phụ kiện là yếu tố giúp người chơi xây dựng nhân vật theo nhiều hướng.

| Phụ kiện         | Hiệu ứng đề xuất                                |
| ---------------- | ----------------------------------------------- |
| Ring of Strength | Tăng ATK                                        |
| Ring of Wisdom   | Tăng MATK                                       |
| Ring of Vitality | Tăng HP                                         |
| Necklace of Mana | Tăng MP                                         |
| Critical Pendant | Tăng Crit Rate                                  |
| Guardian Amulet  | Giảm sát thương nhận vào                        |
| Phoenix Feather  | Một hiệu ứng cứu nguy khi HP về 0, có hồi chiêu |
| Ancient Relic    | Kích hoạt nội tại đặc biệt                      |

### **5.4. Phân cấp độ hiếm của trang bị**

| Độ hiếm   | Mô tả                                   |
| --------- | --------------------------------------- |
| Common    | Trang bị cơ bản                         |
| Uncommon  | Có chỉ số phụ                           |
| Rare      | Có nhiều dòng thuộc tính                |
| Epic      | Có nội tại đặc biệt                     |
| Legendary | Trang bị đặc trưng, thường gắn với Boss |
| Mythic    | Trang bị đặc biệt ở giai đoạn cuối      |

Đây là thứ tự phẩm chất đề xuất. Tỷ lệ rơi và sức mạnh cần được cân bằng theo tiến trình 50 tầng.

### **5.5. Set Equipment – Bộ trang bị**

Trang bị cùng một bộ có thể kích hoạt hiệu ứng cộng thêm.

Ví dụ:

**Forest Ranger Set**

| Số món | Hiệu ứng       |
| ------ | -------------- |
| 2 món  | +5% Move Speed |
| 4 món  | +10% Crit Rate |

**Iron Guardian Set**

| Số món | Hiệu ứng                                          |
| ------ | ------------------------------------------------- |
| 2 món  | +10% HP                                           |
| 4 món  | Tăng hiệu quả khiên hoặc giảm sát thương nhận vào |

**Dragon Knight Set**

| Số món | Hiệu ứng                          |
| ------ | --------------------------------- |
| 2 món  | +10% Fire Resistance              |
| 4 món  | Kỹ năng có thêm hiệu ứng đốt cháy |

Con số trong các ví dụ chỉ là giá trị mẫu, cần kiểm thử để tránh bộ trang bị này vượt trội hoàn toàn so với những lựa chọn khác.

# **PHẦN III. CƯỜNG HÓA VÀ CHẾ TẠO TRANG BỊ**

## **6. Enhancement System – Đập đồ, cường hóa**

[Dimraeth](https://images.openai.com/static-rsc-4/CQm_n5wCXIvG5UWxi_S3EuzithYeA3aCleQ6XFk4nmfNwhzENonZNnO7FOioQJrvQSAKVfmlm9Mpy7nw0MjYiXOKxVQ0gNWJJCqVbXrbXlheKbXC9FoBKxpE_HQmnt46ax00q5WEhf3isp9V0HmHWSmuZsgUOnNE4DU5lkqq3ug?purpose=inline)

[jestr.gg](https://www.jestr.gg/games/dimraeth?utm_source=chatgpt.com)

Đây là hệ thống cốt lõi gắn với NPC Doran.

### **Cách hoạt động**

Người chơi lựa chọn một trang bị, sau đó sử dụng vàng và nguyên liệu cường hóa.

Cấp cường hóa từ `+0` đến `+10`.

| Cấp       | Hiệu quả đề xuất                           |
| --------- | ------------------------------------------ |
| +0        | Chỉ số gốc                                 |
| +1 đến +3 | Tăng chỉ số cơ bản                         |
| +4 đến +6 | Tăng mạnh hơn, mở hiệu ứng ánh sáng nhẹ    |
| +7 đến +9 | Có hiệu ứng đặc biệt, ngoại hình phát sáng |
| +10       | Cường hóa tối đa, hiệu ứng hoàn thiện      |

### **Tỷ lệ cường hóa mẫu**

| Cấp mục tiêu | Tỷ lệ thành công |
| ------------ | ---------------- |
| +1           | 100%             |
| +2           | 100%             |
| +3           | 100%             |
| +4           | 85%              |
| +5           | 75%              |
| +6           | 65%              |
| +7           | 55%              |
| +8           | 45%              |
| +9           | 35%              |
| +10          | 25%              |

**Đề xuất chống mất trang bị:**

- Thất bại không làm trang bị biến mất.
- Thất bại không làm tụt cấp cường hóa.
- Thất bại tiêu hao vàng và một phần nguyên liệu.
- Mỗi lần thất bại cộng 5 điểm phần trăm vào tỷ lệ thành công cho lần thử tiếp theo.
- Sau khi thành công, phần tỷ lệ cộng thêm được đặt lại.

Cách này vẫn tạo cảm giác hồi hộp khi đập đồ nhưng tránh khiến người chơi mất hoàn toàn một trang bị hiếm vì một lần thất bại.

### **Nguyên liệu cường hóa**

| Nguyên liệu      | Nguồn thu thập         |
| ---------------- | ---------------------- |
| Iron Fragment    | Quái thường            |
| Refined Stone    | Quái Elite             |
| Magic Ore        | Tầng đặc biệt          |
| Arcane Crystal   | Boss                   |
| Enhancement Core | Nhiệm vụ và thành tích |

## **7. Dismantle System – Tháo dỡ trang bị**

[Calamity Wiki](https://images.openai.com/static-rsc-4/V2FtlAys3ty2sMbgm82cYBqqL5HV-Hcr3H1wVIYPb2a1HErMFHKcti0AM8cKkiZ52fVqseMjXxWIlHwo-VSC7WMaoYkpOUOlPq_HGFuW6cEYBFSJ5XPIQ6gvB4JK6v7bqoMVtp7H7AHTu3H2Tf8UUTVLfx3h6NZMJmzCmevkJGQ?purpose=inline)

[wiki.calamity.online](https://wiki.calamity.online/wiki/repair-salvage?utm_source=chatgpt.com)

Người chơi có thể biến trang bị không sử dụng thành nguyên liệu.

Ví dụ:

| Trang bị bị tháo dỡ | Nguyên liệu nhận                      |
| ------------------- | ------------------------------------- |
| Common              | Iron Fragment                         |
| Uncommon            | Iron Fragment + Refined Stone         |
| Rare                | Refined Stone + Magic Ore             |
| Epic                | Magic Ore + Arcane Crystal            |
| Legendary           | Arcane Crystal + nguyên liệu đặc biệt |

Quy tắc quan trọng:

- Không cho tháo dỡ trang bị đang mặc.
- Có chức năng khóa vật phẩm.
- Có hộp xác nhận trước khi tháo dỡ.
- Không cho tháo dỡ các vật phẩm nhiệm vụ hoặc vật phẩm cốt truyện.
- Trang bị Boss đặc biệt cần có xác nhận riêng.

## **8. Crafting System – Chế tạo trang bị**

[Oray Studios](https://images.openai.com/static-rsc-4/kgsuWb9eII25touhn7Mb7AcRyT_InJ2r4swJ-kjltQoiQBUk3mnN9vb9Ri28xFv45YRa1dSTOFLJ6Ju7df4ReiitY1vf7_s3JgL1URdkxU7Fsspk6VStzyk_xVGyLW-69biKsZPYL2hwB7Wo-czO-isuFA2b5AgmQzCFYcZmy04?purpose=inline)

[oraystudios.com](https://oraystudios.com/portfolio.html?id=25\&utm_source=chatgpt.com)

Một số trang bị không rơi trực tiếp từ quái vật mà phải chế tạo.

**Công thức ví dụ:**

| Trang bị      | Nguyên liệu                   |
| ------------- | ----------------------------- |
| Iron Sword    | Iron Ore + Gold               |
| Forest Bow    | Wood + Monster Fang           |
| Frost Staff   | Magic Ore + Frost Crystal     |
| Dragon Armor  | Dragon Scale + Arcane Crystal |
| Ancient Relic | Boss Core + Soul Essence      |

Ngoài công thức, người chơi cần có bản thiết kế (Blueprint).

Blueprint có thể nhận từ:

- Boss.
- Rương kho báu.
- Nhiệm vụ phụ.
- Thành tích khám phá.
- NPC bán hàng đặc biệt.

## **9. Rune & Enchantment System – Khắc ấn**

Đây là hệ thống tạo nên sự khác biệt giữa hai người chơi cùng sử dụng một trang bị.

[OBSIDIAN UI - RPG / MMORPG / ARPG](https://images.openai.com/static-rsc-4/JN9kYN9oVHyJGrgqHxoDnGoL1VCOchqnp0q8OJCQTxCLyO7Wmo-jz1d20w4QX9O1yVTwT-nBf5b5-ehYA5Js3xxIpNDpKvRVu_UlKG0v6F_aBzYn_UAxbDcR4CkRQfqKrrBUkkZnH9l-smqTCmEvUgbOL2kmZI0eop1JrZu__3U?purpose=inline)

[gameassetdeals.com](https://www.gameassetdeals.com/asset/206302/obsidian-ui-rpg-mmorpg-arpg?utm_source=chatgpt.com)

### **Các loại Rune**

| Rune          | Hiệu ứng               |
| ------------- | ---------------------- |
| Flame Rune    | Tăng sát thương Lửa    |
| Frost Rune    | Tăng sát thương Băng   |
| Thunder Rune  | Tăng sát thương Sét    |
| Vitality Rune | Tăng HP                |
| Fury Rune     | Tăng ATK               |
| Guardian Rune | Tăng DEF               |
| Soul Rune     | Tăng hiệu quả Linh Hồn |
| Beast Rune    | Tăng hiệu quả sủng thú |

Cơ chế:

- Trang bị có thể có 1–3 khe Rune tùy độ hiếm.
- Rune được chế tạo hoặc nhận từ Boss.
- Có thể tháo Rune để sử dụng lại.
- Mỗi trang bị chỉ được sử dụng số khe đã mở khóa.

Để tránh quá nhiều RNG, người chơi nên được lựa chọn Rune mình muốn lắp thay vì phải quay ngẫu nhiên chỉ số.

# **PHẦN IV. LINH HỒN – SOUL SYSTEM**

## **10. Soul System – Hệ thống linh hồn**

Đây là một trong những hệ thống phát triển sức mạnh quan trọng nhất.

[Steam Community :: Voyagers of Nera](https://images.openai.com/static-rsc-4/-RSSdoF_J6MgOWQ4L2-D7I0XYkbUrYgxIm0wE6MN483Y8qCeUHfk6NQqKHwJUySFffWkt6G8tdMEh1e-W6GDWljc71IrKVKx3oWwTlhWfhd_zWWqyoCYYi5S9Lu9ZoJ63rUDa_R2FriWFKVNBbYy1dMuxaCSFbOwlLMmaZNXIHE?purpose=inline)

[steamcommunity.com](https://steamcommunity.com/app/2686630/allnews/?utm_source=chatgpt.com)

**Ý tưởng:** Trong tháp tồn tại những linh hồn cổ đại. Người chơi có thể kết nối với chúng thông qua Soul Core.

Linh hồn không phải sủng thú. Chúng là nguồn sức mạnh gắn với nhân vật, cung cấp nội tại và kỹ năng đặc biệt.

### **10.1. Các loại linh hồn**

[드래곤빌리지 컬렉션](https://images.openai.com/static-rsc-4/pRLIeS7gwb8fs7GiYWESG0mlZYBREN4NURBLEfADRFnu0fnUnOYcBkb_D2O4dPSuELfc-rtxOIRTnuGjPgy2P5SwKU8P9B4AaI4wnM4a6FHoWYqNGKEdlFWIC4aDilzmt6ShjUZv_gqWPi5DsIEi64lXCFkwaomt-GZBjmDXiHE?purpose=inline)

**Flame Soul**

Thiên về tấn công, sát thương Lửa và đốt cháy.

[Frost Sprite by TrulyMalicious on DeviantArt](https://images.openai.com/static-rsc-4/1o1Smac3zD8UL9THYyOjXsOBsOR6aDhZ6tRkOjpesI8ozTbdHg2roYAzd-xr_ujtyCLcQ3QiWBoGhMP8vljFY_BACuLic26jq0sdTkCrByhcwTGABgp2jUy-wsPsddOPROCWHbeDZm9ZpIp_i4hso1Si7jSSiA6pACBdjWdYeU0?purpose=inline)

**Frost Soul**

Thiên về khống chế, làm chậm và đóng băng.

[Cliffs Notes for Dante: Final Fantasy IV’s Elemental Fiends — Thrilling Tales of Old Video Games](https://images.openai.com/static-rsc-4/tVMxXbQtTxJo0IvLHrjebImfkwptrTDPEZI7AIU2CdKwKUXoKDDsmM2d-gCbJKAfVWJUYVNbQOLiRumR-CFvRC35-2XwyBsHEnolMzEXjPUMT0EadMx4GlFBLnhCnM_oDdQ4m-meDVaZOVNoyDLKBm2bH9DGgpslO79do7mmA9U?purpose=inline)

**Wind Soul**

Thiên về tốc độ, di chuyển và né tránh.

[Isometric In Video Games And Pixel Art, sprite, creature, Animation, fantasy, game, Tree, hand, character, mythical Creature | Anyrgb](https://images.openai.com/static-rsc-4/nrFddjaXQDblt6hpGAe7A8yVn9i_Vbhs65n5OE30muwWWFo3IYowAxignFhVJRMxq2G6ECUSvHqQca1FzdhRHyZJQy5j4SZwhcc7c3Y_ppONWc7TxdyQQRvYBq0Qn6NiG7KopyX6gHnzBi2QLjnLKLTLCNL2g-Up2BNpwBFzqqU?purpose=inline)

**Earth Soul**

Thiên về HP, phòng thủ và tạo lá chắn.

### **10.2. Chỉ số và kỹ năng linh hồn**

Mỗi linh hồn có:

- Cấp linh hồn.
- Độ hiếm.
- Nội tại.
- Kỹ năng chủ động.
- Kỹ năng thức tỉnh.
- Tiến trình nâng cấp.

Ví dụ Flame Soul:

| Cấp    | Năng lực                |
| ------ | ----------------------- |
| Rank 1 | Tăng sát thương Lửa     |
| Rank 2 | Mở khóa Fire Aura       |
| Rank 3 | Tăng hiệu quả đốt cháy  |
| Rank 4 | Tăng sức mạnh kỹ năng   |
| Rank 5 | Thức tỉnh Inferno Burst |

### **10.3. Nâng cấp linh hồn**

Nguyên liệu cần có:

- Soul Essence.
- Soul Fragment.
- Elemental Crystal.
- Boss Soul Core.

Nguồn thu thập:

- Quái vật đặc biệt.
- Boss.
- Nhiệm vụ NPC Liora.
- Rương cổ đại.
- Sự kiện trong tầng.

### **10.4. Soul Awakening – Thức tỉnh**

Khi đạt Rank 5, linh hồn có thể thức tỉnh.

Ví dụ:

- Flame Soul → Infernal Soul.
- Frost Soul → Absolute Zero Soul.
- Wind Soul → Storm Soul.
- Earth Soul → Titan Soul.

Thức tỉnh thay đổi hiệu ứng và mở thêm kỹ năng. Người chơi chỉ trang bị một linh hồn chính tại một thời điểm để tránh sức mạnh cộng dồn mất cân bằng.

# **PHẦN V. SỦNG THÚ – PET SYSTEM**

## **11. Pet System – Hệ thống sủng thú**

["Fox Guardian: The Mystical Fox of the Enchanted Woods 2:3" Essential T-Shirt for Sale by ZGigerBarker | Redbubble](https://images.openai.com/static-rsc-4/ctRCvSbxu4qsUgkh6CjZkzZni5xU0EkZLtMGyq62oZcH7IRPOL2fREOQeoGxTx6bGkwl59YtNuw-Wrci5cI-Ciuk5RfkIvRFyhrN121Q2b-zzV-DXHIRWgi989ZynvIv_v3HraOkpFl6FnrrgsH4hIuqb2DcZzqEXwHztmttFZk?purpose=inline)

[Cute Pixel Art Creatures DALL·E Prompt | PromptBase](https://images.openai.com/static-rsc-4/9UCZlnEJjyKES7ss10yvQVgtGsdiod70IScKgxbAu8ucu8OrrptJWZrtUDO7YtaPi725T65zuZ8DHthy7HIUw8-9wN7ovzqpOdC-00vClY8SukJTITm6bYEa_jOq7Ig5hMGz-ex2viIsx9YI9lNbZ9QPEPGkO4Dwk0q-MY858Tw?purpose=inline)

[A Hero’s Best Friend — Details and Events | by DeFi Kingdoms | DeFi Kingdoms Official | Medium](https://images.openai.com/static-rsc-4/ZMoCC4hgxk7XebhP9ndb-Ab9auUmxEy9eApWgEQyIzaipBviV5hIlsmpx8MUBobW773Q440-tZAEKD7QiDujQt7cghXn97bWm2kn59zEveaBYG1VWv9faJiiJPoXJ7ngCvsqpdiR7vq-kf9K37CQC_UhW9-VowqoR0F5dBT3aKw?purpose=inline)

11

Sủng thú là người bạn đồng hành thực sự của nhân vật.

Khác với Linh Hồn, sủng thú có thể xuất hiện trên bản đồ, đi theo nhân vật và hỗ trợ trong chiến đấu.

### **11.1. Các loại sủng thú**

| Sủng thú       | Vai trò    | Năng lực                      |
| -------------- | ---------- | ----------------------------- |
| Ember Fox      | Tấn công   | Gây sát thương Lửa            |
| Stone Turtle   | Phòng thủ  | Tạo lá chắn                   |
| Wind Falcon    | Hỗ trợ     | Tăng tốc độ và tấn công từ xa |
| Healing Fairy  | Hồi phục   | Hồi HP theo điều kiện         |
| Shadow Wolf    | Sát thương | Tăng chí mạng                 |
| Treasure Mimic | Thu thập   | Tăng cơ hội nhận vật phẩm phụ |

### **11.2. Các chỉ số sủng thú**

| Chỉ số    | Chức năng       |
| --------- | --------------- |
| Pet Level | Cấp độ sủng thú |
| Pet HP    | Sinh mệnh       |
| Pet ATK   | Sát thương      |
| Pet DEF   | Phòng thủ       |
| Pet Speed | Tốc độ          |
| Bond      | Độ thân thiết   |
| Pet Rank  | Cấp tiến hóa    |

### **11.3. Phát triển sủng thú**

Vòng lặp:

**Tìm trứng hoặc giải cứu sủng thú**

**Thuần hóa và mở khóa**

**Nuôi dưỡng và tăng Level**

**Tăng Bond và mở khóa kỹ năng**

**Tiến hóa sủng thú**

### **11.4. Pet Evolution – Tiến hóa**

Ví dụ với Ember Fox:

[Pixilart - fire fox by LesbianRaccoon](https://images.openai.com/static-rsc-4/A9wy6V3N7j8iced7KXCgnQFhH8-ZdHSLjxWX9BIlBAhEGZMaS9jA6arUs0me9UlzOwnh7tbO-hzCGkPUGv2hte4UDG6clMmSTBTPfvPsSkT3c8B-iDwOrOArm4tpgPp5OvM5gQEVSAB7dhhpWWAGdynTJMEe5itFiBh6-ENbTuk?purpose=inline)

Ember Fox

[Creature Clash: Echoes — A Monster Card Roguelite | Hatch · Battle · Evolve](https://images.openai.com/static-rsc-4/vCNPfmF8bbsrOXsefTjTl1QStyMbkc121TzpS58Bj8GU1iDe9kseiAUHt-9GoW5yi1Idc_aap4eNSurgXk82lYyuYc7MJbzYNICvWLGsyVAQID7HD1OTt7n6wz9vJ8Ynq6EDL73zdrWor4u94e0Yu5QRxXobgn6HgQbIWlGQUm0?purpose=inline)

Blaze Fox

[Pixilart - Nine Tailed Fox by Foodie-Fox](https://images.openai.com/static-rsc-4/gV3Wbpp7QDwpbxX6P716tnI07Xxuyy_F6Xrsmw8dLSWFfYHRWYDmr78kHmOshrPMJuoNnjFVx-zMTzGy3TYLNxE6ZsdQUzUI5rDPdytnPgyAT7rjoZusXA8QY5Uj--LnU-RMIS7YRKFo9NlkgLC6-BY_MaeaYXeAlhkAby-dSmg?purpose=inline)

Inferno Fox

Cơ chế tiến hóa:

- Đạt cấp độ nhất định.
- Đạt độ thân thiết.
- Có đủ nguyên liệu.
- Hoàn thành nhiệm vụ tiến hóa.

**Giới hạn đề xuất:** Chỉ sử dụng một sủng thú chiến đấu cùng lúc. Những sủng thú còn lại được lưu trong bộ sưu tập. Điều này giúp cân bằng chiến đấu và giảm độ phức tạp của AI.

# **PHẦN VI. VẬT PHẨM VÀ KINH TẾ**

## **12. Consumable System – Vật phẩm tiêu hao**

Các vật phẩm được phân chia thành nhóm rõ ràng.

| Nhóm       | Vật phẩm                | Công dụng                 |
| ---------- | ----------------------- | ------------------------- |
| Recovery   | Health Potion           | Hồi HP                    |
| Recovery   | Mana Potion             | Hồi MP                    |
| Recovery   | Greater Potion          | Hồi nhiều HP/MP           |
| Buff       | Strength Elixir         | Tăng ATK tạm thời         |
| Buff       | Guardian Elixir         | Tăng DEF tạm thời         |
| Resistance | Fire Resistance Potion  | Kháng Lửa                 |
| Resistance | Frost Resistance Potion | Kháng Băng                |
| Utility    | Teleport Stone          | Trở về điểm nghỉ hợp lệ   |
| Pet        | Pet Food                | Tăng EXP sủng thú         |
| Pet        | Bond Treat              | Tăng Bond                 |
| Material   | Boss Core               | Chế tạo vật phẩm đặc biệt |
| Material   | Soul Fragment           | Nâng cấp linh hồn         |

Đề xuất giới hạn số ô sử dụng nhanh, ví dụ 4 ô Quick Slot. Các vật phẩm mạnh có thời gian hồi hoặc thời gian tác dụng rõ ràng để tránh lạm dụng.

## **13. Currency System – Tiền tệ**

Không nên tạo quá nhiều loại tiền vì người chơi sẽ khó hiểu giá trị của từng loại.

Đề xuất 4 loại chính:

[Pixel gold coin simple retro icon](https://images.openai.com/static-rsc-4/JJC1JpQD3yen1CjOkyL1K9AZkedi1KlDGE9q9jG78gsw1099HATcrmoBDVBzp2Yvky8XQxNaK6EotPqz3fnCh0sDjZ-GgeIeNB6_8xyUFYcz5CJZO8l6pX9UwLm716hY8Lu1TFS7smuUt5ByQ6iDNLOINhu_phGDkc6Bd-_vatwVjwXZ2B2P3vPytdwTYQWa?purpose=inline)

**Gold – Vàng**

Mua bán, cường hóa, chế tạo và nâng cấp dịch vụ.

[Pixel art Blue Brilliant Crystal Icon. Retro Style Game Asset or Arcade Element. 8 Bit Pixel Quartz Mineral Resource Gemstone Treasure.](https://images.openai.com/static-rsc-4/BmEZYOyQcTgLg8rIUKCWW22MITSG3acmTJihQamMHCiZxd2r4aNYLcgccA_fcm2bIpXCicZ71Dv95yu9PFZ-qtCi5wt2SGxe-Iqj2q3gzL8zed6QMNOhOyk8FZj7oZEJG8EoBz0e_44rLVZ6XQS7GJ30nKxeUQU9zNu4dm2tYp17kFgVXI0B4pG-FaEpQHIU?purpose=inline)

**Arcane Materials – Nguyên liệu ma thuật**

Chế tạo, phù phép và cường hóa trang bị.

[Moonrise Arena - Pixel Action RPG Download APK for Android (Free) | mob.org](https://images.openai.com/static-rsc-4/74y14BI5mkfZQTBq7yNoqZ6iSsX7SuFdkApRpG6equtPHIsfDRA49rH5YQ_qRDjA_wcogeg0ImvNr3-SXgYYh8TyahIUzwPqgzHE-odKWur2lgIQCl1UzdX361IpZAlQxIy_ECwnkGgLzr99fVY4shbdJWWnfxNhfzH2Bo4d1rg?purpose=inline)

**Soul Essence – Tinh chất linh hồn**

Nâng cấp và thức tỉnh linh hồn.

[Pixel Art Paw Print Icon](https://images.openai.com/static-rsc-4/9vlPwzCIH1GrAdQjMIKfv3KN63kzG4W5mFfhmm_wHS1r0JMLOpqagHDM3qg0_g9HdmWNCJ730nKTiuNSq97AHARkaQgVAxq07yvmZuDLm8n0sNWwxNSmjpbJZ_L2LU50zwHpEcwgbExayykwpOShbHavdsbv3xrFcMTW2vSRVNpU760el1U_MNLQ9OqgcM9I?purpose=inline)

**Beast Token – Huy hiệu thú**

Nuôi dưỡng, huấn luyện và tiến hóa sủng thú.

Các nguyên liệu thông thường như quặng, da, móng vuốt, vảy rồng vẫn tồn tại dưới dạng item trong kho, không cần biến tất cả thành một loại tiền riêng.

### **Cách kiếm vàng**

- Tiêu diệt quái vật.
- Bán trang bị không dùng.
- Hoàn thành nhiệm vụ.
- Mở rương kho báu.
- Đánh bại Boss.
- Hoàn thành thử thách.

### **Quy tắc cân bằng kinh tế**

Nên có một số cơ chế kiểm soát lạm phát:

- Cường hóa tiêu hao vàng.
- Mua bán có chênh lệch giá.
- Chế tạo trang bị cần nguyên liệu.
- Không cho bán vật phẩm nhiệm vụ.
- Boss không nên là nguồn vàng duy nhất.

# **PHẦN VII. QUEST, THÀNH TỰU VÀ QUÁI VẬT**

## **14. Quest System – Hệ thống nhiệm vụ**

Có 4 nhóm nhiệm vụ:

| Loại        | Nội dung                       | Phần thưởng                     |
| ----------- | ------------------------------ | ------------------------------- |
| Main Quest  | Cốt truyện chính               | Mở khóa tầng và cốt truyện      |
| Side Quest  | Nhiệm vụ NPC                   | Vàng, vật phẩm, quan hệ         |
| Bounty      | Săn quái và Elite              | EXP và nguyên liệu              |
| Exploration | Khám phá tầng, rương và bí mật | Trang bị, Blueprint, thành tích |

### **Ví dụ nhiệm vụ**

**Nhiệm vụ: Những mảnh vỡ của ký ức**

NPC: Elena.

Mô tả: Tìm kiếm ba mảnh ký ức bị thất lạc tại Rừng Khởi Nguyên.

Mục tiêu:

- Thu thập 3 Memory Fragment.
- Tiêu diệt 5 Goblin.
- Quay lại nói chuyện với Elena.

Phần thưởng:

- Gold.
- EXP.
- Soul Essence.
- Một đoạn hội thoại mới.

### **Quest có lựa chọn**

Một số nhiệm vụ có thể đưa ra lựa chọn:

- Tha thứ cho NPC.
- Giao vật phẩm cho NPC.
- Giữ lại vật phẩm.
- Đưa ra một quyết định ảnh hưởng đến nhiệm vụ sau.

Không nhất thiết mỗi lựa chọn phải tạo một nhánh truyện rất lớn. Có thể dùng các cờ trạng thái (quest flags) để thay đổi hội thoại và phần thưởng.

## **15. Bestiary – Bách khoa toàn thư quái vật**

[Fantasy Bestiary UI & Monster Pixel Art Pack - CraftPix.net](https://images.openai.com/static-rsc-4/BBaLblRENtOxa9YJVcL57rbiV_ww7M4wqUse8Doqo6D8rDTPiQFSFeG7fogVbacKlkimn-Iw1Dg72o64Zvap2bZmoyf7Qt9ZyD7TiPFn3UcWhSNWifR0nESOcbEPI4i4s26crtnYT0aRTUkQNhrWO3DnLeej2tAZr7KXfJ7Gm04?purpose=inline)

[craftpix.net](https://craftpix.net/product/fantasy-bestiary-ui-monster-pixel-art-pack/?utm_source=chatgpt.com)

Người chơi có thể thu thập dữ liệu về các loại quái.

Mỗi quái có:

- Tên.
- Hình ảnh.
- Khu vực xuất hiện.
- Cấp độ.
- HP và sức tấn công.
- Điểm yếu nguyên tố.
- Kháng nguyên tố.
- Vật phẩm có thể rơi.
- Mô tả cốt truyện.

Khi tiêu diệt đủ số lượng, người chơi mở khóa thêm thông tin và phần thưởng khám phá.

## **16. Achievement System – Thành tựu**

Ví dụ:

| Thành tựu       | Điều kiện                   |
| --------------- | --------------------------- |
| First Blood     | Tiêu diệt quái vật đầu tiên |
| Tower Climber   | Đạt tầng 10                 |
| Boss Hunter     | Đánh bại 5 Boss             |
| Soul Awakening  | Thức tỉnh linh hồn đầu tiên |
| Beast Master    | Tiến hóa một sủng thú       |
| Master Smith    | Cường hóa trang bị lên +10  |
| Treasure Seeker | Mở 50 rương                 |
| Tower Conqueror | Chinh phục tầng 50          |

Phần thưởng nên là vật phẩm trang trí, danh hiệu, tiền và nguyên liệu vừa phải; không nên bắt buộc người chơi phải đạt thành tích khó mới có thể tiếp tục cốt truyện.

# **PHẦN VIII. LIÊN KẾT HỆ THỐNG VỚI 50 TẦNG**

## **17. Tiến trình phát triển theo từng khu vực**

Mỗi khu vực cần mang lại tài nguyên và động lực phát triển mới, chứ không chỉ tăng HP và sát thương quái vật.

| Khu vực             | Tầng  | Nguyên liệu đặc trưng        | Phần thưởng nổi bật       |
| ------------------- | ----- | ---------------------------- | ------------------------- |
| Rừng Khởi Nguyên    | 1–5   | Forest Wood, Goblin Fang     | Forest Ranger Set         |
| Hầm Mỏ Bóng Tối     | 6–10  | Dark Ore, Stone Core         | Iron Guardian Set         |
| Nghĩa Địa Cổ        | 11–15 | Soul Ash, Death Fragment     | Death Knight Weapon       |
| Tháp Băng Giá       | 16–20 | Frost Crystal                | Frost Mage Set            |
| Hang Động Dung Nham | 21–25 | Dragon Scale, Flame Core     | Dragon Knight Set         |
| Rừng Ma Thuật       | 26–30 | Ancient Seed, Nature Essence | Nature Relic              |
| Thành Phố Máy Móc   | 31–35 | Mechanical Core              | Mechanical Equipment      |
| Vương Quốc Bóng Đêm | 36–40 | Dark Crystal                 | Shadow Equipment          |
| Thiên Giới Sụp Đổ   | 41–45 | Celestial Feather            | Celestial Equipment       |
| Đỉnh Tháp           | 46–50 | Tower Fragment               | Tower Legendary Equipment |

### **Boss độc quyền**

Mỗi Boss nên có ít nhất một nguyên liệu độc quyền hoặc bản thiết kế trang bị.

| Boss                | Vật phẩm độc quyền đề xuất |
| ------------------- | -------------------------- |
| Goblin King         | Goblin King's Emblem       |
| Stone Giant         | Heart of the Mountain      |
| Death Knight        | Death Knight's Shard       |
| Ice Queen           | Frozen Crown               |
| Fire Dragon         | Dragon Heart               |
| Ancient Tree Spirit | Seed of Eternity           |
| Doom Machine        | Mechanical Core            |
| Dark Overlord       | Abyssal Sigil              |
| Fallen Angel        | Celestial Feather          |
| Tower Architect     | Architect's Fragment       |

Những nguyên liệu này được dùng để chế tạo trang bị đặc trưng, mở khóa nâng cấp hoặc tiếp tục phát triển cốt truyện.

**Quy tắc thiết kế:** Trang bị Boss không nên chỉ là phiên bản có chỉ số cao hơn trang bị thường. Chúng nên có nội tại riêng, tạo lối chơi khác biệt.

# **PHẦN IX. VÒNG LẶP GAMEPLAY HOÀN CHỈNH**

## **18. Gameplay Loop**

## **Tower Exploration Loop**

**1. Chuẩn bị tại căn cứ**

Trang bị, chọn linh hồn, chọn sủng thú và mua vật phẩm.

**2. Khám phá tầng**

Tìm quái vật, rương báu, NPC và bí mật.

**3. Chiến đấu và thu thập**

EXP, Gold, trang bị, nguyên liệu, mảnh linh hồn.

**4. Phát triển nhân vật**

Level Up, chế tạo, cường hóa, nâng cấp Soul và Pet.

**5. Đối đầu Boss**

Tìm điểm yếu, né kỹ năng, sử dụng chiến thuật và vật phẩm.

**6. Mở khóa khu vực tiếp theo**

Nhận phần thưởng, mở tính năng và khám phá cốt truyện mới.

Vòng lặp này lặp lại trong 10 khu vực, đồng thời mở rộng dần hệ thống phát triển.

# **PHẦN X. GIAO DIỆN GAME CẦN CÓ**

## **19. Danh sách giao diện**

[드로바 - 포세이큰 킨 (Drova - Forsaken Kin) | STOVE 스토어](https://images.openai.com/static-rsc-4/R3kZPJVRRXTMBhApb1P6j7JTzoOlQalFWAQeFpFBmEaCwf0_fhgpUB9km8fJKO3dt4dzyxEACvuTBtxznAZIjkaArNx5dVmD2Yy-NQbj9iSy7YKl-jfmOBaSlqdkzXZlASpTZ4X30D-K2e2L3G_SE3wcoZlPTobNdJ5HzSEezFI?purpose=inline)

[Dungeon Rushers PC Review | GameWatcher](https://images.openai.com/static-rsc-4/pC435TqB_Ug_YXoIv9ZmEj36ICs5v21ngX02QDK11sQi6YIBaDjZftNPkZMxpUzqNF1XeCwx-4RM6QG5mWStzZhJ5pmu7_VQqO1vUY6KDja1hePtgTj3kH2WwAysJe7xU1WL2p0_ivTFtQYTz7MmAhNj2lqVwvRFJtRbvnGo8tw?purpose=inline)

[Buy cheap Forge Cat CD Key 🏷️ Best Price | GG.deals](https://images.openai.com/static-rsc-4/N99msZWbVTo87PeP82pVAw0h-RhrzTdZT_LfF7dlzHSwqawCAn2jJnLeYESDDCJBuZqdQt0YErgxRsTZo2Pky5bJvZOr5o9wLSrVvBasibnvBUcrfM2uNuNhCOFL9JwgJ0gNaGZOgmRAp_7KiC_BMyrhUIohXHVJ4iHY2UvUV-Y?purpose=inline)

19

Để không bỏ sót các màn hình quan trọng, mình đề xuất chia thành 4 nhóm:

| Nhóm     | Giao diện                                                            |
| -------- | -------------------------------------------------------------------- |
| Main     | Main Menu, Character Selection, Game HUD, Pause                      |
| RPG      | Character Status, Inventory, Equipment, Skill Tree                   |
| Services | Shop, Blacksmith, Crafting, Enchanting, Soul, Pet, Alchemy           |
| World    | Dialogue, Quest, Map, Bestiary, Achievement, Floor Clear, Boss Clear |

### **Bố cục HUD**

[PC版 ZENONIA 1：記憶の糸 まとめページ](https://images.openai.com/static-rsc-4/mDWZHu9zrD1odHGX5z6Y1Xwp3lA-I8DsN9B5tVRn_F0BzjzvwA3FHib0JVvmrPci1YB3PtGlEAU9wkqUxGSaGPtjbrTVXvV5-Ug1smfU76tTEYbEO7_c5AedoYDMx_Il2FcVTu1DKJxSrgElq8S_wekvgJtN5mj45qwtd17EzIg?purpose=inline)

[4gamer.net](https://www.4gamer.net/games/017/G101759/?utm_source=chatgpt.com)

HUD trong khi chơi nên có:

- Thanh HP và MP.
- Cấp độ và EXP.
- Thanh kỹ năng.
- Vật phẩm sử dụng nhanh.
- Chỉ báo sủng thú.
- Thông tin nhiệm vụ hiện tại.
- Bản đồ nhỏ.
- Thông báo vật phẩm nhận được.

Không nên hiển thị toàn bộ chỉ số RPG trên màn hình chiến đấu. Những thông tin như Equipment, Bestiary hoặc Soul Tree nên nằm trong menu riêng.

# **PHẦN XI. KIẾN TRÚC KỸ THUẬT**

## **20. Các module nên xây dựng**

Với dự án Phaser + TypeScript + Vite đã đề xuất trước đó, nên tách các hệ thống thành module độc lập.

| Module            | Trách nhiệm                         |
| ----------------- | ----------------------------------- |
| CharacterSystem   | Nhân vật, chỉ số, Level             |
| CombatSystem      | Tính sát thương, hiệu ứng chiến đấu |
| SkillSystem       | Kỹ năng và hồi chiêu                |
| EquipmentSystem   | Trang bị và chỉ số cộng thêm        |
| InventorySystem   | Kho đồ và vật phẩm                  |
| EnhancementSystem | Cường hóa                           |
| CraftingSystem    | Chế tạo, tháo dỡ                    |
| EnchantmentSystem | Rune và phù phép                    |
| SoulSystem        | Linh hồn                            |
| PetSystem         | Sủng thú                            |
| EconomySystem     | Vàng và nguyên liệu                 |
| ShopSystem        | Mua và bán                          |
| QuestSystem       | Nhiệm vụ                            |
| DialogueSystem    | Hội thoại NPC                       |
| EnemySystem       | AI quái vật                         |
| BossSystem        | Cơ chế Boss                         |
| FloorSystem       | Quản lý 50 tầng                     |
| LootSystem        | Rơi vật phẩm                        |
| SaveSystem        | Lưu và tải dữ liệu                  |

### **20.1. Nguyên tắc kiến trúc quan trọng**

Không nên viết logic từng trang bị, từng tầng, từng NPC thành những đoạn code riêng biệt.

Thay vào đó, hãy dùng cấu hình dữ liệu.

Ví dụ mô hình trang bị:

```typescript
type EquipmentType =
  | "weapon"
  | "offhand"
  | "helmet"
  | "armor"
  | "gloves"
  | "boots"
  | "necklace"
  | "ring"
  | "relic";

type Rarity =
  | "common"
  | "uncommon"
  | "rare"
  | "epic"
  | "legendary"
  | "mythic";

interface Equipment {
  id: string;
  name: string;
  type: EquipmentType;
  rarity: Rarity;

  requiredLevel: number;
  enhancementLevel: number;

  stats: {
    hp?: number;
    mp?: number;
    atk?: number;
    matk?: number;
    def?: number;
    mdef?: number;
    critRate?: number;
    critDamage?: number;
    moveSpeed?: number;
  };

  socketCount: number;
  setId?: string;
  passiveEffectId?: string;
}
```

Ví dụ một trang bị:

```typescript
const forestSword: Equipment = {
  id: "forest_sword_001",
  name: "Forest Guardian Sword",
  type: "weapon",
  rarity: "rare",

  requiredLevel: 5,
  enhancementLevel: 0,

  stats: {
    atk: 25,
    critRate: 2
  },

  socketCount: 1,
  setId: "forest_guardian",
  passiveEffectId: "forest_energy"
};
```

### **20.2. Những dữ liệu nên được tách riêng**

```plaintext
src/
├── game/
│   ├── scenes/
│   ├── entities/
│   ├── combat/
│   └── world/
│
├── systems/
│   ├── character/
│   ├── combat/
│   ├── inventory/
│   ├── equipment/
│   ├── enhancement/
│   ├── crafting/
│   ├── soul/
│   ├── pet/
│   ├── quest/
│   ├── dialogue/
│   ├── economy/
│   ├── loot/
│   └── save/
│
├── data/
│   ├── characters/
│   ├── npcs/
│   ├── equipment/
│   ├── weapons/
│   ├── armor/
│   ├── pets/
│   ├── souls/
│   ├── enemies/
│   ├── bosses/
│   ├── quests/
│   ├── floors/
│   └── items/
│
├── ui/
│   ├── hud/
│   ├── inventory/
│   ├── shop/
│   ├── blacksmith/
│   ├── soul/
│   ├── pet/
│   └── dialogue/
│
└── assets/
    ├── characters/
    ├── enemies/
    ├── bosses/
    ├── npcs/
    ├── items/
    ├── maps/
    └── effects/
```

### **20.3. Save System**

Đây là thành phần bắt buộc để người chơi không mất tiến trình.

Các dữ liệu cần lưu:

| Nhóm        | Dữ liệu                                  |
| ----------- | ---------------------------------------- |
| Character   | Level, EXP, HP, MP, chỉ số               |
| Progress    | Tầng cao nhất, Boss đã đánh bại          |
| Inventory   | Item ID, số lượng, trang bị              |
| Equipment   | Trang bị đang mặc, cấp cường hóa         |
| Soul        | Linh hồn mở khóa, cấp và thức tỉnh       |
| Pet         | Sủng thú, cấp, tiến hóa, Bond            |
| Quest       | Nhiệm vụ đang thực hiện và đã hoàn thành |
| NPC         | NPC đã mở khóa và trạng thái hội thoại   |
| Economy     | Vàng và nguyên liệu                      |
| Achievement | Thành tích đã đạt                        |

Nên lưu theo phiên bản schema để có thể cập nhật cấu trúc Save Data mà không làm hỏng dữ liệu cũ. Với MVP chạy trên trình duyệt, LocalStorage có thể dùng để thử nghiệm; khi dữ liệu tăng lên nên cân nhắc IndexedDB.

# **PHẦN XII. ƯU TIÊN TRIỂN KHAI CHO NHÓM 3 NGƯỜI**

Một lưu ý quan trọng: Có đầy đủ đặc tả không đồng nghĩa phải xây dựng tất cả tính năng cùng lúc. Nếu triển khai đồng thời cả 10 NPC, 7 loại vũ khí, hệ thống Rune, Pet, Soul và 50 tầng thì nhóm rất dễ bị quá tải.

Mình đề xuất chia thành 3 cấp độ.

**P0 – Bắt buộc phải có để game chơi được**

Core Gameplay

- Player và Combat.
- HP, MP, EXP, Level.
- Inventory và Equipment.
- 3 loại vũ khí.
- 4 loại giáp.
- Merchant và Blacksmith.
- Shop và Enhancement.
- Enemy và Boss.
- Floor Manager.
- Dialogue và Save System.

  **P1 – Tạo chiều sâu cho RPG**

RPG Progression

- Crafting và Dismantle.
- Soul System.
- Pet System.
- Quest System.
- Rune và Enchantment.
- Equipment Set.
- Alchemy và Consumable.
- Bestiary.

  **P2 – Nội dung mở rộng và hoàn thiện**

Advanced Content

- Soul Awakening nâng cao.
- Pet Evolution nhiều giai đoạn.
- Mythic Equipment.
- Nhiệm vụ có lựa chọn và nhánh phụ.
- Relic đặc biệt.
- Achievement mở rộng.
- Sự kiện bí mật trong tầng.
- Các bộ trang bị và kỹ năng Boss độc quyền.

## **21. Phân công 3 thành viên**

| Thành viên | Trách nhiệm chính  | Module                                           |
| ---------- | ------------------ | ------------------------------------------------ |
| Người 1    | Character & Combat | Character, Skill, Combat, Equipment              |
| Người 2    | World & Content    | Enemy, Boss, Floor, Quest, Dialogue, Loot        |
| Người 3    | RPG Services & UI  | Inventory, Shop, Blacksmith, Soul, Pet, UI, Save |

**Các phần cần phối hợp:** dữ liệu trang bị, công thức sát thương, API giữa các module, Save Data và kiểm thử tích hợp.

Mỗi module nên có interface và dữ liệu mẫu trước khi các thành viên phát triển song song. Đặc biệt, người 2 không nên tự viết hệ thống Loot riêng nếu `LootSystem` đã do module chung quản lý.

# **PHẦN XIII. CÁC QUY TẮC THIẾT KẾ KHÔNG NÊN BỎ QUA**

Để tránh hệ thống RPG trở nên rối và khó cân bằng, mình đề xuất chốt trước các quy tắc sau:

| Vấn đề    | Quy tắc thiết kế                                      |
| --------- | ----------------------------------------------------- |
| Trang bị  | Một vật phẩm có ID duy nhất                           |
| Cường hóa | Thất bại không phá hủy trang bị                       |
| Tháo dỡ   | Không tháo dỡ đồ đang mặc hoặc đang khóa              |
| Rune      | Có thể tháo để tái sử dụng                            |
| Linh hồn  | Một linh hồn chính được kích hoạt                     |
| Sủng thú  | Một sủng thú chiến đấu tại một thời điểm              |
| Shop      | Không bán trang bị mạnh nhất của khu vực              |
| Boss      | Có nguyên liệu và phần thưởng độc quyền               |
| Quest     | Không tạo nhiệm vụ không thể hoàn thành               |
| Save      | Lưu sau các mốc quan trọng và khi có thay đổi dữ liệu |
| Inventory | Có giới hạn rõ ràng và khả năng mở rộng               |
| Economy   | Không tạo quá nhiều loại tiền tệ                      |
| Balance   | Mọi chỉ số phải có kiểm thử                           |

## **22. Tổng kết phạm vi game sau khi mở rộng**

# **Tower of Trials**

Đề xuất phạm vi nội dung cho phiên bản RPG đầy đủ

# **50**

Tầng tháp

# **10**

Boss chính

# **10**

NPC chính

# **7**

Nhóm vũ khí

# **10**

Vị trí trang bị

# **4**

Nhóm linh hồn ban đầu

**Các hệ thống chính**

Character

Combat

Equipment

Inventory

Enhancement

Dismantle

Crafting

Rune

Soul

Pet

Quest

Dialogue

Shop

Economy

Alchemy

Bestiary

Achievement

Boss

Floor

Save

## **Đề xuất chốt thiết kế**

Có một nguyên tắc mình đặc biệt khuyến nghị: **Mỗi hệ thống phải tạo ra lý do để người chơi sử dụng hệ thống khác.**

Ví dụ, người chơi đánh Boss để lấy Dragon Scale, dùng Dragon Scale chế tạo Dragon Armor, cường hóa Dragon Armor bằng Magic Ore, gắn Flame Rune, sử dụng Flame Soul và chọn Ember Fox làm sủng thú. Khi đó, tất cả hệ thống đều liên kết với nhau thành một vòng lặp phát triển sức mạnh có ý nghĩa.

Đồng thời, tầng 50 nên là kết thúc của **chặng tháp đầu tiên**, không nhất thiết giải quyết hết bí ẩn của thế giới. Phần thưởng sau Boss cuối có thể mở ra manh mối về một hành trình tiếp theo, giúp câu chuyện có khả năng phát triển thành nhiều phần mà không phải phủ nhận tiến trình người chơi đã đạt được.

**Thứ tự triển khai mình khuyến nghị:** Character/Combat → Inventory/Equipment → Shop/Blacksmith → Floor/Boss → Soul → Pet → Quest/Dialogue → Rune/Crafting nâng cao. Đây là thứ tự ưu tiên kỹ thuật, giúp kiểm chứng vòng chơi cốt lõi trước khi đầu tư vào nội dung mở rộng.