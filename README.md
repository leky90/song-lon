# Sóng Lớn

**Chơi ngay:** https://leky90.github.io/song-lon/

Sóng Lớn là game lướt sóng lớn chạy trên trình duyệt. Bạn leo mặt sóng, bay qua đỉnh, làm động tác trên không rồi đáp xuống trước con sóng kế tiếp. Hình ảnh, chuyển động và âm thanh đều do code tạo ra, không dùng game engine.

| Phím | Khi đang lướt | Khi đang bay |
| --- | --- | --- |
| ← → | Rẽ ván | Xoay người |
| ↑ ↓ | Tăng tốc, ghìm ván | Lộn vòng |
| Space | Nhảy | Giữ để nắm ván |

Phím `F` bật toàn màn hình, `V` đổi sang góc nhìn thứ nhất, `P` để máy tự lướt, `H` ẩn chữ, `M` tắt tiếng. Trên điện thoại, kéo nửa trái màn hình để lái và chạm nút Nhảy.

## Lái bằng hai bàn tay

Chọn **Lái bằng hai tay**, nhấn **Bật camera**, rồi giơ hai bàn tay xoè và giữ yên một giây.

| Cử động | Khi đang lướt | Khi đang bay |
| --- | --- | --- |
| Nghiêng hai tay như xoay vô lăng | Rẽ ván | Xoay người |
| Nâng hoặc hạ cả hai tay | Tăng tốc hoặc ghìm ván | Lộn vòng |
| Nắm cả hai tay | Nhảy | Giữ để nắm ván |

Lần đầu, game dẫn bạn qua từng động tác với hai bàn tay mờ làm mẫu. Hai bàn tay của bạn cũng hiện ngay trên cảnh game. Ô camera tách bạn khỏi căn phòng và đặt bạn lên mặt biển, với nền là cảnh sau lưng người lướt. Phím `B` đổi lại nền thật.

Hình camera được nhận diện ngay trong trình duyệt của bạn. Game không lưu và không gửi hình hay số liệu nào đi đâu. Lần đầu bật, trình duyệt tải khoảng 22 MB bộ nhận diện từ chính trang này.

Bộ nhận diện tay và phần tách nền là [MediaPipe](https://github.com/google-ai-edge/mediapipe) của Google, giấy phép Apache 2.0. Giấy phép và ghi chú bản quyền nằm cùng thư mục `hands-…`.

Ý tưởng lấy từ [bản demo lướt sóng của Leo](https://x.com/Leo_Elory/status/2135137966590984366). Ngoài MediaPipe, toàn bộ code của game này được viết mới.

Kho này chỉ chứa bản đã đóng gói để GitHub Pages phục vụ.
