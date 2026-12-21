# Hướng dẫn bật đồng bộ 4 người & đưa lên web (mất ~5 phút)

Thư mục này chạy trực tiếp bằng HTML/CSS/JS tĩnh (không cần cài Node.js hay build).

- **Đồng bộ chung (Firebase Realtime Database):** toàn bộ 136 câu gốc + câu nhóm thêm mới, chỉnh sửa, xóa/khôi phục thùng rác, nhập hàng loạt JSON.
- **Lưu riêng trên từng máy (`localStorage`):** tiến độ **Đã thuộc**, **Đã lưu**, và mạch đang xem dở.

---

## Bước 1: Tạo Firebase Realtime Database miễn phí (~3 phút)

1. Mở https://console.firebase.google.com và đăng nhập tài khoản Google.
2. Bấm **Create a project** (đặt tên tuỳ ý, ví dụ `ee2021-nhom4`, tắt Google Analytics cho nhanh).
3. Trong menu trái, vào **Build → Realtime Database → Create Database**:
   - Chọn region **Singapore (`asia-southeast1`)** cho nhanh ở Việt Nam.
   - Chọn **Start in locked mode** rồi bấm **Enable**.
4. Chuyển sang tab **Rules** của Realtime Database, dán đoạn rules dưới đây rồi bấm **Publish**:

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "rooms": {
      "$roomId": {
        ".read": "$roomId.matches(/^r_[a-f0-9]{16}$/)",
        "added": {
          "$qid": {
            ".write": "$roomId.matches(/^r_[a-f0-9]{16}$/) && (newData.val() == null || (newData.hasChildren(['id', 's', 'q', 'a']) && newData.child('q').isString() && newData.child('q').val().length <= 1500 && newData.child('a').isString() && newData.child('a').val().length <= 7000))"
          }
        },
        "edits": {
          "$qid": {
            ".write": "$roomId.matches(/^r_[a-f0-9]{16}$/) && (newData.val() == null || ((!newData.child('q').exists() || (newData.child('q').isString() && newData.child('q').val().length <= 1500)) && (!newData.child('a').exists() || (newData.child('a').isString() && newData.child('a').val().length <= 7000))))"
          }
        },
        "presence": {
          "$clientId": {
            ".write": "$roomId.matches(/^r_[a-f0-9]{16}$/) && $clientId.matches(/^[a-zA-Z0-9_-]{1,40}$/) && (newData.val() == null || (newData.child('name').isString() && newData.child('name').val().length <= 40 && newData.child('online').isBoolean()))"
          }
        }
      }
    }
  }
}
```

5. Lấy thông tin cấu hình:
   - Bấm biểu tượng bánh răng **Project Settings** (góc trên bên trái) → kéo xuống mục **Your apps** → bấm biểu tượng **Web (`</>`)** → đặt tên bất kỳ → **Register app**.
   - Copy các giá trị trong `firebaseConfig` (đặc biệt nhớ lấy đúng `databaseURL` hiển thị ở đầu tab **Data** của Realtime Database, dạng `https://...-default-rtdb.asia-southeast1.firebasedatabase.app`).
6. Mở file `firebase-config.js` trong thư mục này và dán vào `window.FIREBASE_CONFIG`.
   - Bạn có thể đặt sẵn `window.DEFAULT_ROOM_CODE = "ee2021-nhom4-matkhau";` nếu muốn cả 4 bạn mở link lên là vào thẳng đúng phòng (chỉ cần nhập tên).

---

## Bước 2: Đưa lên mạng miễn phí cho 4 bạn dùng (~2 phút)

Chọn 1 trong 2 cách (cả 2 đều miễn phí vĩnh viễn và chạy tốt trên cả điện thoại lẫn máy tính):

### Cách A — Netlify Drop (nhanh nhất, 30 giây)
1. Mở https://app.netlify.com/drop
2. Kéo thả **cả thư mục `ee2021-quiz-sync`** vào trình duyệt.
3. Lấy đường link dạng `https://ten-trang.netlify.app` gửi cho 3 bạn còn lại.
   *(Mẹo: trong web bấm vào ô phòng nhóm ở góc trái → **Sao chép link mời** để gửi link đã gắn sẵn `?room=...`)*

### Cách B — GitHub Pages (dễ cập nhật lâu dài)
1. Tạo 1 repo mới trên GitHub (public hoặc private nếu có Pro), upload toàn bộ file trong `ee2021-quiz-sync` lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/root`)**.
3. Sau ~1 phút, web sẽ mở tại `https://<username>.github.io/<ten-repo>/`.

---

## Cách 4 bạn sử dụng hàng ngày
1. Mở link web, lần đầu nhập **Tên hiển thị** (ví dụ: Minh, Lan, Huy, Tú) và **Mã phòng chung** (đặt mã khó đoán một chút, ví dụ `ee2021-nhom4-9821`).
2. Khi 1 người **Thêm câu hỏi**, **Sửa câu hỏi**, **Xóa / Khôi phục** hoặc **Nhập từ JSON**, 3 máy còn lại sẽ **tự cập nhật tức thì** kèm nhãn tên người thêm/sửa.
3. Nếu sửa nhầm 1 trong 136 câu gốc, bấm nút sửa trên câu đó rồi chọn **Khôi phục bản gốc**.
4. Dấu **Đã thuộc** và **Đã lưu** luôn giữ riêng trên máy của từng người.
