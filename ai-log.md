# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 | Viết test cho 3 tiêu chí trong `docs/criteria.md` rồi dừng, chưa sửa code. | Tạo `tests/cancel-past.test.js` với 3 test T1, T2, T3. | Chạy `npm test` (T1 pass, T2 & T3 fail `200 !== 409`), kiểm `git status`, commit riêng tệp test. |
| 2 | Viết code để cả bộ test qua, không sửa tệp test. | Cập nhật `server/index.js` kiểm tra giờ bắt đầu so với giờ máy chủ, trả `409` nếu đã bắt đầu/đã qua. | Chạy `npm test` (11/11 pass), kiểm `git diff --stat` (chỉ sửa `server/index.js`), commit. |
| 3 | Dọn phần vừa thêm, không đổi hành vi; chạy lại test. | Tách `isBookingNotStarted(row, now)` ra ngoài handler trong `server/index.js`. | Chạy lại `npm test` (11/11 pass). |

## 2. Kết quả test

| Mốc | Lệnh | Dòng tổng kết (tests, pass, fail) | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| Trước khi làm | `npm test` | `tests 8, pass 8, fail 0` | Không có | - |
| Đỏ | `npm test` | `tests 11, pass 9, fail 2` | `AssertionError: 200 !== 409` | `4bc2e57` |
| Xanh | `npm test` | `tests 11, pass 11, fail 0` | Không có | `2ba69ba` |

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| (Bài này không yêu cầu thử làm hỏng) | - | - |

## 4. Một chỗ agent làm lệch hoặc làm thiếu

- Không thấy chỗ lệch: đã kiểm tra `git diff --stat` sau bước Xanh (không sửa tệp test) và kiểm tra trực tiếp trên trình duyệt với lịch hôm qua và lịch ngày mai.

## 5. Giải thích bằng lời của mình

- Test nào canh quy tắc, nó gửi gì và mong gì?
  `T1` hủy lịch tương lai (`2099-05-01`), mong `200` và `status === 'cancelled'`. `T2` hủy lịch quá khứ (`2000-01-01`), mong `409` và `status === 'booked'`. `T3` hủy chuỗi lặp quá khứ, mong `409` và không buổi nào bị hủy.
- Bộ test còn chưa canh điều gì?
  Chưa test trường hợp chuỗi lặp có cả buổi quá khứ lẫn buổi tương lai (chỉ hủy các buổi tương lai, giữ nguyên buổi quá khứ).
