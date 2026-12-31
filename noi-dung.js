/* ============================================================
   NỘI DUNG THIỆP – chỉ cần sửa file này, không phải động vào index.html
   - Chỉ sửa phần chữ nằm giữa hai dấu nháy "..."
   - Giữ nguyên dấu phẩy ở cuối dòng
   - Muốn ẩn một mục: để trống ""  (hoặc [] với danh sách)
   ============================================================ */
window.THIEP = {

  // Điền xong hết thì đổi true thành false để bỏ dải "BẢN MẪU" ở đầu trang
  banMau: false,

  // Thiệp nhà gái: cô dâu đứng trước. Đổi thành false nếu muốn chú rể đứng trước.
  coDauTruoc: true,

  coDau: {
    ten: "Cẩm Ly",                    // tên ngắn: phong bì, cuối thiệp
    hoTen: "Nguyễn Thị Cẩm Ly",       // họ tên đầy đủ: dưới ảnh cô dâu
    anh: "anh/codau.jpg",
    ongBa: ["Ông Nguyễn Văn Mạnh", "Bà Chu Thị Sanh"],
  },
  chuRe: {
    ten: "Mạnh Trường",
    hoTen: "Nguyễn Mạnh Trường",
    anh: "anh/chure.jpg",
    ongBa: ["Ông Nguyễn Văn Tỉnh", "Bà Nguyễn Hồng Điệp"],
  },

  // Ngày giờ chính: dùng cho phong bì, tờ lịch và đồng hồ đếm ngược.
  // Viết theo mẫu NĂM-THÁNG-NGÀY T GIỜ:PHÚT. Thứ trong tuần tự tính.
  ngayCuoi: "2027-01-08T11:00",

  cauTrich: "Gặp được nhau là duyên,\nở lại bên nhau là một đời.",
  loiMoi: "Trân trọng kính mời quý khách\ntới dự lễ cưới của hai con chúng tôi",

  // Thêm hoặc bớt sự kiện bằng cách chép / xoá cả khối { ... },
  suKien: [
    {
      ten: "Lễ Vu Quy",
      luc: "2027-01-08",             // chưa có giờ; có rồi thì viết "2027-01-08T09:00"
      amLich: "Ngày 1 tháng 12 năm Bính Ngọ",
      noi: "Tư gia nhà gái",
      diaChi: "Cụm 8, xã Liên Minh, Hà Nội",
      banDo: "",   // dán link chia sẻ Google Maps; để trống thì ẩn nút "Xem bản đồ"
    },
    {
      ten: "Tiệc Cưới",
      luc: "2027-01-08",             // chưa có giờ; có rồi thì viết "2027-01-08T11:00"
      amLich: "Ngày 1 tháng 12 năm Bính Ngọ",
      noi: "Tư gia nhà gái",
      diaChi: "Cụm 8, xã Liên Minh, Hà Nội",
      banDo: "",
    },
  ],

  // Ảnh: chép ảnh vào thư mục "anh" rồi đặt đúng tên như dưới đây
  anhPhongBi: ["anh/bia1.jpg", "anh/bia2.jpg"],   // 2 ảnh trồi lên từ phong bì
  anhLon: "anh/anh7.jpg",                        // ảnh dọc, tràn chiều ngang
  anhCamOn: "anh/anh7.jpg",                         // ảnh ngang ở cuối thiệp
  album: [                                          // bao nhiêu ảnh cũng được, nên là số chẵn
    "anh/anh1.jpg",
    "anh/anh2.jpg",
    "anh/anh5.jpg",
    "anh/anh6.jpg",
    "anh/anh8.jpg",
    "anh/anh9.jpg",
  ],

  // Nhạc nền: chép file mp3 vào thư mục thiệp rồi ghi tên, ví dụ "nhac.mp3". Để trống = không có nhạc.
  nhac: "nhac.mp3",

  // Mừng cưới: để danh sách rỗng [] nếu không muốn có mục này.
  // qr là ảnh mã QR lưu từ app ngân hàng; để "" nếu chỉ ghi số tài khoản.
  mungCuoi: [],

  // Link nhận lời chúc & xác nhận tham dự (cách lấy: xem HUONG_DAN.md, phần 3)
  linkNhanLoiChuc: "https://script.google.com/macros/s/AKfycbzWeMlVoNoycrxezt_iSpd53NKBLqPCOv2Clt_PCeiZlhXxuNEOoxUp4O9VvK7Z-4bGcA/exec",

  loiCamOn: "Sự hiện diện của quý khách là món quà quý nhất đối với hai gia đình chúng tôi. Xin chân thành cảm ơn và rất mong được đón tiếp!",
};
