# Trả lời bài tập Ex06 - Hủy được cả cuộc họp đã diễn ra

1. **Giai đoạn Đỏ (Red):**
   - Viết `tests/cancel-past.test.js` cho 3 tiêu chí trong `docs/criteria.md`.
   - `T1: hủy lịch trong tương lai thì được` **qua ngay** vì chức năng hủy hiện tại vốn đã cho phép hủy mọi lịch ở trạng thái `booked`, bao gồm cả lịch tương lai.
   - `T2` đỏ: `Expected values to be strictly equal: 200 !== 409` (nhận `200`, mong `409`).
   - `T3` đỏ: `Expected values to be strictly equal: 200 !== 409` (nhận `200`, mong `409`).
   - Đã commit riêng tệp test tại commit `4bc2e57`.

2. **Giai đoạn Xanh (Green):**
   - Sửa `server/index.js` để kiểm tra thời gian bắt đầu của lịch so với giờ hiện tại của máy chủ; từ chối (`409`) nếu lịch đã bắt đầu hoặc đã qua, và với `scope === 'following'` chỉ hủy những buổi chưa bắt đầu.
   - `npm test`: `tests 11, pass 11, fail 0`.
   - `git diff --stat`: chỉ thay đổi `server/index.js`, không sửa tệp test. Commit tại `2ba69ba`.

3. **Giai đoạn Dọn (Refactor):**
   - Tách hàm `isBookingNotStarted(row, now)` ra phạm vi module trong `server/index.js` để tránh lặp logic và gọn hơn, không đổi hành vi.
   - Chạy lại `npm test`: `tests 11, pass 11, fail 0`.

4. **Kiểm thử trên trình duyệt (`http://localhost:5190/`):**
   - Đặt lịch ngày hôm qua (`27/12/2026`, "Họp hôm qua") và bấm Hủy: bị từ chối (`409`), hiện lỗi `"Không thể hủy lịch đã bắt đầu hoặc đã qua"`, trạng thái vẫn `"Đã đặt"` (`evidence/browser-cancel-yesterday-rejected.png`).
   - Đặt lịch ngày mai (`29/12/2026`, "Họp ngày mai") và bấm Hủy: hủy thành công, trạng thái đổi sang `"Đã hủy"` (`evidence/browser-cancel-tomorrow-ok.png`).
