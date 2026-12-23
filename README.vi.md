# Human Studio Community

[English](README.md) · **Tiếng Việt** · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md)

Tùy chỉnh nhân vật 3D có sẵn khung xương và tạo chuyển động ngay trên trình duyệt máy tính hoặc điện thoại. Bạn có thể bắt đầu với một nhân vật mẫu, tạo khuôn mặt từ ảnh chân dung hoặc gắn khung xương cho tệp GLB của mình. Đây là **ba công cụ riêng**, mỗi công cụ có cách xuất tệp khác nhau.

[Mở trình chỉnh sửa](https://buicongnguyen.github.io/human-studio-community/) · [Face Fit](https://buicongnguyen.github.io/human-studio-community/fit.html) · [Auto Rig Lite](https://buicongnguyen.github.io/human-studio-community/rig.html) · [Khám phá công viên](https://buicongnguyen.github.io/human-studio-community/explore.html)

## Thử với nhân vật có sẵn

Chọn **Phát bài hát** ở màn hình đầu tiên để xem A06 hát *Good Morning, Little Village*. Kéo để xoay góc nhìn, chụm hai ngón tay hoặc lăn chuột để thu phóng. Để chuyển sang tiếng Việt, chọn biểu tượng quả địa cầu bên cạnh nút đổi giao diện sáng/tối.

1. **Nhân vật → Cơ thể:** chọn nhân vật, kiểu tóc và trang phục rồi điều chỉnh tỷ lệ cơ thể. Bạn có thể [so sánh A06 và A08](https://buicongnguyen.github.io/human-studio-community/#pair) khi cả hai thể hiện cùng một chuỗi biểu cảm.
2. **Khuôn mặt:** di chuyển thanh thời gian, chỉnh nụ cười hoặc động tác chớp mắt, rồi chọn **Đặt khung khóa**. Tính năng nhìn theo máy quay chỉ có trong bản xem trước.
3. **Động tác → Điệu nhảy:** chọn một trong [12 điệu nhảy](https://buicongnguyen.github.io/human-studio-community/#club) rồi bật nhạc để nhân vật vừa hát vừa nhảy. Bài hát mẫu có sẵn lời và dữ liệu đồng bộ khẩu hình. Với nhạc riêng không kèm dữ liệu này, ứng dụng ước lượng chuyển động miệng từ âm thanh.
4. **Cảnh → Lưu:** chọn phông nền, ánh sáng và chờ các thay đổi tải xong trước khi lưu.

**Đồ thể thao:** cả năm nhân vật nữ, chẳng hạn [F01](https://buicongnguyen.github.io/human-studio-community/#f01), đều có thể mặc **Áo ba lỗ và quần đùi**, đi giày hoặc để chân trần. Chọn **Cơ thể → Hỗ trợ → Dáng áo ngực thể thao** để dáng ngực tròn và ổn định hơn khi chuyển động. Tóc và ngực chỉ đung đưa trên màn hình; tệp mô hình đã lưu chỉ chứa chuyển động của khung xương.

**Cơ thể người máy:** mở [A06](https://buicongnguyen.github.io/human-studio-community/?body=android#a06) hoặc [M01](https://buicongnguyen.github.io/human-studio-community/?body=android#m01). Chọn **Cơ thể → Chế độ cơ thể → Người máy**. Đầu, tóc và biểu cảm được giữ nguyên trên bộ xương gồm 112 khớp, trong đó có 30 khớp ngón tay. Chuyển về **Người** (mặc định) để khôi phục trang phục.

Bạn cũng có thể chọn [Đất sét trắng](https://buicongnguyen.github.io/human-studio-community/?body=white-clay#a06) để xem hình nhân liền khối theo tỷ lệ đã chỉnh. Chế độ này thay đổi lưới 3D, khác với hiệu ứng xem trước chỉ đổi chất liệu.

## Tạo khuôn mặt từ ảnh chân dung

[Face Fit](https://buicongnguyen.github.io/human-studio-community/fit.html) mở một trang riêng dùng nhân vật nền A06. Chọn ảnh một người nhìn thẳng, đủ sáng và không bị bóng đổ mạnh (JPEG, PNG hoặc WebP, tối đa 12 MB và 24 megapixel). Nhấn **Fit face & hair**, sau đó chỉnh màu và chi tiết trong **Appearance**.

Công cụ điều chỉnh hình dạng khuôn mặt trên mô hình có sẵn, đồng thời ước lượng kiểu tóc và màu sắc. Chiều sâu và các phần bị che khuất là kết quả suy đoán từ một ảnh, không phải dữ liệu quét 3D. Hãy xuất nhân vật ở tư thế nghỉ ngay trong Face Fit. Kết quả không tự chuyển sang trình chỉnh sửa chính.

Lần đầu sử dụng, trình duyệt tải các mô hình nhận diện từ Google. Ảnh được xử lý trong thẻ trình duyệt hiện tại. Chỉ dùng ảnh bạn có quyền sử dụng. Tệp xuất không chứa ảnh gốc nhưng có thể giữ lại những đặc điểm của người trong ảnh.

### So sánh kết quả

Mỗi ảnh nhỏ hiển thị **bản khớp cơ bản bên trái** và **Face Fit bên phải**. Chọn ảnh để xem cùng một khuôn mặt từ năm góc. Cả 12 ví dụ đều dùng A06, mỗi ví dụ chỉ dùng một ảnh và không chỉnh tay. [Thư viện trên web](https://buicongnguyen.github.io/human-studio-community/fit-examples.html) · [Ảnh đầy đủ và phương pháp](docs/face-fit/README.md)

| 07 · Tóc bob | 08 · Tóc vuốt ra sau | 11 · Tóc dài · ảnh thiếu phần đuôi tóc |
|:--:|:--:|:--:|
| [![07 · Khớp cơ bản / Face Fit](docs/face-fit/pair-07.webp)](docs/face-fit/sheet-07.webp) | [![08 · Khớp cơ bản / Face Fit](docs/face-fit/pair-08.webp)](docs/face-fit/sheet-08.webp) | [![11 · Khớp cơ bản / Face Fit](docs/face-fit/pair-11.webp)](docs/face-fit/sheet-11.webp) |

<details>
<summary>Xem chín ví dụ còn lại</summary>

| 01 · Tóc bob | 02 · Tóc bob | 03 · Tóc ngang vai |
|:--:|:--:|:--:|
| [![01 · Khớp cơ bản / Face Fit](docs/face-fit/pair-01.webp)](docs/face-fit/sheet-01.webp) | [![02 · Khớp cơ bản / Face Fit](docs/face-fit/pair-02.webp)](docs/face-fit/sheet-02.webp) | [![03 · Khớp cơ bản / Face Fit](docs/face-fit/pair-03.webp)](docs/face-fit/sheet-03.webp) |

| 04 · Tóc vuốt ra sau | 05 · Tóc vuốt ra sau | 06 · Tóc dài · ảnh thiếu phần đuôi tóc |
|:--:|:--:|:--:|
| [![04 · Khớp cơ bản / Face Fit](docs/face-fit/pair-04.webp)](docs/face-fit/sheet-04.webp) | [![05 · Khớp cơ bản / Face Fit](docs/face-fit/pair-05.webp)](docs/face-fit/sheet-05.webp) | [![06 · Khớp cơ bản / Face Fit](docs/face-fit/pair-06.webp)](docs/face-fit/sheet-06.webp) |

| 09 · Tóc ngang vai | 10 · Tóc ngang vai | 12 · Tóc ngang vai |
|:--:|:--:|:--:|
| [![09 · Khớp cơ bản / Face Fit](docs/face-fit/pair-09.webp)](docs/face-fit/sheet-09.webp) | [![10 · Khớp cơ bản / Face Fit](docs/face-fit/pair-10.webp)](docs/face-fit/sheet-10.webp) | [![12 · Khớp cơ bản / Face Fit](docs/face-fit/pair-12.webp)](docs/face-fit/sheet-12.webp) |

</details>

## Gắn khung xương cho mô hình GLB tĩnh

Trong [Auto Rig Lite](https://buicongnguyen.github.io/human-studio-community/rig.html), chọn **Try sample character** hoặc mở một tệp GLB từ nguồn đáng tin cậy, có đầy đủ tài nguyên bên trong (tối đa 24 MB). Dùng mô hình người chưa có xương, đứng đối xứng ở tư thế chữ A hoặc T, hướng về +Z, trục Y hướng lên, hai chân tách nhau và tay không chạm thân.

Xem thử chuyển động trước khi tải xuống. Công cụ thử nghiệm này tạo **21 xương cơ thể**, không điều khiển mặt hay ngón tay. Công cụ không tạo bộ xương 112 khớp như nhân vật mẫu và không chuyển đổi sang VRM.

## Chọn định dạng lưu

Trong trình chỉnh sửa, hãy thoát chế độ so sánh, chọn **một nhân vật mẫu** và một động tác có sẵn.

| Mục đích | Chọn trong Lưu | Kết quả |
|---|---|---|
| Chỉnh sửa tiếp | Lưu dự án | Tệp thiết lập `.studio.json`, không phải mô hình. **Chép liên kết** chỉ chia sẻ giao diện ban đầu, không kèm các thay đổi. |
| Mở trong phần mềm 3D | Nhân vật đứng yên / chuyển động · GLB | Mô hình có xương, tùy chọn kèm một điệu nhảy hoặc bốn giây chuyển động có sẵn và các khung khóa biểu cảm. Không kèm âm thanh hay chuyển động nhập từ ngoài. |
| Dùng làm avatar | Avatar · VRM | VRM 1.0 ở tư thế chữ T, 54 khớp được ánh xạ theo chuẩn humanoid và chín biểu cảm cài sẵn. |
| Ghi lại màn trình diễn | Quay video | Tối đa 90 giây kèm bài hát đang phát. Định dạng WebM hoặc MP4 tùy trình duyệt. |

## Chạy trên máy cá nhân

Cần Node.js 22 trở lên, npm và trình duyệt hỗ trợ WebGL 2. Chạy các lệnh sau từ thư mục gốc của dự án:

```sh
npm ci --ignore-scripts
npm test
npm run build
npm start
```

Mở [trang cục bộ](http://127.0.0.1:4173/). Xem [tài liệu kỹ thuật bằng tiếng Anh](docs/reference.md) để biết cách điều khiển, định dạng và giới hạn của tệp. Nếu thiết bị không hỗ trợ 3D trực tiếp, bạn có thể xem [video dựng sẵn](https://buicongnguyen.github.io/human-studio-community/reel.html).

## Giấy phép và hỗ trợ

Mã nguồn Community dùng [MPL 2.0](LICENSE). Mô hình, tệp xuất và âm nhạc có điều khoản riêng. Bạn có thể tải nhân vật mẫu để đánh giá cá nhân và thử nghiệm. Việc xuất tệp không cấp thêm quyền thương mại hay phân phối lại. Xem [tài nguyên](ASSET_LICENSE.md), [tệp xuất](EXPORT_LICENSE.md), [âm nhạc](MUSIC_LICENSE.md), [nguồn chuyển động](web/motion-credits.txt) và [thông báo của bên thứ ba](THIRD_PARTY_NOTICES.md).

Khi [báo lỗi](https://github.com/buicongnguyen/human-studio-community/issues/new), vui lòng ghi rõ thiết bị, trình duyệt và các bước tái hiện. Không đính kèm ảnh hoặc bản ghi riêng tư.

Mã nguồn gốc © 2026 **Bùi Công Nguyên** · [SolluxLabs.com](https://solluxlabs.com/) · [Tặng sao trên GitHub](https://github.com/buicongnguyen/human-studio-community) · [Ủng hộ tự nguyện qua PayPal](https://paypal.me/buicongnguyen80)
