cách quản code mới nhất từ main GitHub

1. Chuyển sang nhánh main
   git switch main
2. Lấy thông tin mới nhất từ GitHub
   git fetch origin
3. Kiểm tra những commit mới trên GitHub
   git log --oneline main..origin/main
4. Cập nhật code về máy
   git pull origin main
5. Kiểm tra kết quả
   git status
   git log -1 --oneline
6. Xoá branch trên máy
   git branch -d feature/test
7. Xoá branch đã tạo để push code trên github
   git push origin --delete feature/player-movement-and-set-map
