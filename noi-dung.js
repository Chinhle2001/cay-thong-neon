/* ======================================================================
   ✏️  SỬA CHỮ Ở ĐÂY  ✏️
   - Chỉ sửa phần chữ nằm GIỮA HAI DẤU NGOẶC KÉP  "  "
   - Không xoá dấu ngoặc kép, dấu phẩy ở cuối dòng, hay các dấu [ ] { }
   - Không gõ thêm dấu ngoặc kép " bên trong câu chữ
   - Sửa xong: bấm Ctrl + S để lưu, rồi mở lại index.html bằng trình duyệt
   ====================================================================== */
window.NOI_DUNG = {
  // Nhạc nền (tuỳ chọn): chép file nhạc vào cùng thư mục với index.html rồi ghi đúng tên file vào đây.
  // Không có file nhạc thì nút Nhạc tự ẩn. Nếu bạn để nguyên, trang tự tìm file tên nhac-giang-sinh.mp3
  nhac: "nhac-giang-sinh.mp3",

  // Các bài nhạc thêm: chép file vào cùng thư mục, rồi ghi tên file trong danh sách.
  danhSachNhac: [],

  // Ảnh kỷ niệm: chép ảnh vào cùng thư mục, rồi ghi tên file, ví dụ "ky-niem.jpg".
  anhKyNiem: [],

  // Tên hiện trên tab trình duyệt
  tenTab: "Cây Thông Neon",

  // Dòng chữ lớn đầu tiên trên tấm thiệp
  chuLon: "Merry Christmas",

  // Người nhận
  guiToi: "Gửi em bé của anh",

  // Tiêu đề lời chúc
  tieuDe: "Giáng Sinh An Lành!",

  // Lời chúc: mỗi dòng là một câu. Muốn thêm dòng thì chép thêm một dòng giống vậy.
  loiChuc: [
    "Mong mùa đông này, yêu thương và may mắn luôn bên em bé,",
    "Dù tương lai có ra sao, chỉ cần bình an là đủ.",
    "Chúc em bé của anh luôn mỉm cười, một mùa đông thật ấm áp.",
  ],

  // Câu chúc hiện ra mỗi lần bấm vào hộp quà dưới gốc cây
  chucKhiMoQua: [
    "Chúc em bé một mùa Giáng Sinh thật ấm áp bên người thương ✨",
    "Mong mọi điều ước của em bé sẽ thành hiện thực 🎄",
    "Bình an và hạnh phúc luôn ở bên em bé 💖",
    "Noel vui vẻ nha em bé ❄️",
    "Cảm ơn vì đã ở bên anh  trong mùa đông này 🎁",
  ],

  // Lời nhắn bí mật: xuất hiện sau khi mở hộp quà đủ 3 lần
  soLanMoQua: 3,
  biMatTieuDe: "Có một điều anh muốn nói...",
  biMatNoiDung:
    "Cảm ơn em đã xuất hiện và làm mùa đông này trở nên ấm áp hơn. Dù tương lai thế nào, anh vẫn mong em luôn cười, an tâm và hạnh phúc. Đây là món quà nhỏ dành riêng cho em 💖",
};
