cách lấy code mới nhất từ main GitHub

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

cách push code từ nhánh lên github

1. Chuyển sang nhánh cần push
   git switch feature/test
2. Kiểm tra thay đổi
   git status
3. Đưa code vào Staging
   git add .
4. Commit code "Quan trọng vcl nha th l hưng"
   git commit -m "Mô tả thay đổi"
5. Push lên GitHub
   git push -u origin feature/test
6. Xoá branch trên máy
   git branch -d feature/test
7. Xoá branch đã tạo để push code trên github
   git push origin --delete feature/player-movement-and-set-map

Đồng bộ github-main sang gitlab-main

# 1. Lấy code mới nhất từ GitHub

git fetch origin

# 2. Cập nhật local main

git switch main
git pull --ff-only origin main

# 3. Tạo nhánh đồng bộ

git switch -c sync/github-main-YYYYMMDD

# 4. Đẩy lên GitLab

git push -u gitlab sync/github-main-YYYYMMDD

# 5. Tạo MR trên GitLab

# sync/github-main-YYYYMMDD -> main
