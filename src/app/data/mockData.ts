// ==========================================
// DỮ LIỆU MẪU HỆ THỐNG NHẬN DIỆN BIỂN SỐ XE
// ==========================================

export type LoaiXe = "Xe máy" | "Ô tô con" | "Xe tải" | "Xe buýt";
export type TrangThaiXe = "Đang trong bãi" | "Đã ra" | "Vi phạm";
export type TrangThaiO = "trong" | "co_xe" | "dat_cho";

export interface PhuongTien {
  id: string;
  bienSo: string;
  loaiXe: LoaiXe;
  chuXe: string;
  soDienThoai: string;
  thoiGianVao: string;
  thoiGianRa?: string;
  soTienPhi?: number;
  trangThai: TrangThaiXe;
  viTriO?: string;
  ghiChu?: string;
  mauXe?: string;
}

export interface LichSuNhanDien {
  id: string;
  bienSo: string;
  doChinhXac: number;
  thoiGian: string;
  loaiXe: LoaiXe;
  hinhAnh?: string;
  moHinhSuDung: string;
  trangThai: "Thành công" | "Thất bại" | "Cần xác nhận";
}

export interface OGiuXe {
  id: string;
  soO: string;
  tang: number;
  khu: string;
  trangThai: TrangThaiO;
  bienSo?: string;
  thoiGianVao?: string;
  loaiXe?: LoaiXe;
}

// Dữ liệu phương tiện mẫu
export const danhSachPhuongTien: PhuongTien[] = [
  {
    id: "PT001",
    bienSo: "51A-123.45",
    loaiXe: "Ô tô con",
    chuXe: "Nguyễn Văn An",
    soDienThoai: "0901234567",
    thoiGianVao: "2026-03-20 07:15:32",
    trangThai: "Đang trong bãi",
    viTriO: "A-101",
    mauXe: "Trắng",
    ghiChu: "",
  },
  {
    id: "PT002",
    bienSo: "59B-678.90",
    loaiXe: "Xe máy",
    chuXe: "Trần Thị Bình",
    soDienThoai: "0912345678",
    thoiGianVao: "2026-03-20 07:30:11",
    trangThai: "Đang trong bãi",
    viTriO: "B-205",
    mauXe: "Đỏ",
    ghiChu: "",
  },
  {
    id: "PT003",
    bienSo: "30G-456.78",
    loaiXe: "Xe tải",
    chuXe: "Lê Văn Cường",
    soDienThoai: "0923456789",
    thoiGianVao: "2026-03-20 06:45:00",
    thoiGianRa: "2026-03-20 10:20:00",
    soTienPhi: 45000,
    trangThai: "Đã ra",
    mauXe: "Xanh",
    ghiChu: "Xe giao hàng",
  },
  {
    id: "PT004",
    bienSo: "51C-321.09",
    loaiXe: "Ô tô con",
    chuXe: "Phạm Thị Dung",
    soDienThoai: "0934567890",
    thoiGianVao: "2026-03-20 08:05:44",
    trangThai: "Đang trong bãi",
    viTriO: "A-102",
    mauXe: "Đen",
    ghiChu: "",
  },
  {
    id: "PT005",
    bienSo: "77H-111.22",
    loaiXe: "Xe máy",
    chuXe: "Hoàng Văn Em",
    soDienThoai: "0945678901",
    thoiGianVao: "2026-03-20 08:30:00",
    thoiGianRa: "2026-03-20 12:00:00",
    soTienPhi: 5000,
    trangThai: "Đã ra",
    mauXe: "Bạc",
    ghiChu: "",
  },
  {
    id: "PT006",
    bienSo: "43A-888.77",
    loaiXe: "Xe buýt",
    chuXe: "Công ty ABC",
    soDienThoai: "0956789012",
    thoiGianVao: "2026-03-20 09:00:00",
    trangThai: "Đang trong bãi",
    viTriO: "C-301",
    mauXe: "Vàng",
    ghiChu: "Xe hợp đồng",
  },
  {
    id: "PT007",
    bienSo: "51D-567.34",
    loaiXe: "Ô tô con",
    chuXe: "Vũ Thị Giang",
    soDienThoai: "0967890123",
    thoiGianVao: "2026-03-20 09:15:20",
    trangThai: "Đang trong bãi",
    viTriO: "A-103",
    mauXe: "Bạc",
    ghiChu: "",
  },
  {
    id: "PT008",
    bienSo: "60B-999.11",
    loaiXe: "Xe máy",
    chuXe: "Đặng Văn Hùng",
    soDienThoai: "0978901234",
    thoiGianVao: "2026-03-20 06:00:00",
    thoiGianRa: "2026-03-20 08:00:00",
    soTienPhi: 5000,
    trangThai: "Đã ra",
    mauXe: "Đen",
    ghiChu: "",
  },
  {
    id: "PT009",
    bienSo: "51F-234.56",
    loaiXe: "Ô tô con",
    chuXe: "Ngô Thị Lan",
    soDienThoai: "0989012345",
    thoiGianVao: "2026-03-20 10:00:00",
    trangThai: "Đang trong bãi",
    viTriO: "A-104",
    mauXe: "Xanh dương",
    ghiChu: "",
  },
  {
    id: "PT010",
    bienSo: "29A-777.88",
    loaiXe: "Xe máy",
    chuXe: "Bùi Văn Minh",
    soDienThoai: "0990123456",
    thoiGianVao: "2026-03-20 10:30:00",
    trangThai: "Đang trong bãi",
    viTriO: "B-210",
    mauXe: "Đỏ",
    ghiChu: "",
  },
  {
    id: "PT011",
    bienSo: "51G-444.55",
    loaiXe: "Ô tô con",
    chuXe: "Phan Thị Nga",
    soDienThoai: "0901122334",
    thoiGianVao: "2026-03-19 14:00:00",
    thoiGianRa: "2026-03-19 18:30:00",
    soTienPhi: 30000,
    trangThai: "Đã ra",
    mauXe: "Trắng",
    ghiChu: "",
  },
  {
    id: "PT012",
    bienSo: "51K-332.10",
    loaiXe: "Xe tải",
    chuXe: "Trịnh Văn Oanh",
    soDienThoai: "0902233445",
    thoiGianVao: "2026-03-20 05:30:00",
    thoiGianRa: "2026-03-20 07:00:00",
    soTienPhi: 30000,
    trangThai: "Đã ra",
    mauXe: "Xám",
    ghiChu: "Xe vật liệu xây dựng",
  },
];

// Lịch sử nhận diện mẫu
export const lichSuNhanDien: LichSuNhanDien[] = [
  {
    id: "LS001",
    bienSo: "51A-123.45",
    doChinhXac: 97.5,
    thoiGian: "2026-03-20 07:15:32",
    loaiXe: "Ô tô con",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Thành công",
  },
  {
    id: "LS002",
    bienSo: "59B-678.90",
    doChinhXac: 95.2,
    thoiGian: "2026-03-20 07:30:11",
    loaiXe: "Xe máy",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Thành công",
  },
  {
    id: "LS003",
    bienSo: "30G-???78",
    doChinhXac: 62.1,
    thoiGian: "2026-03-20 07:45:00",
    loaiXe: "Xe tải",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Cần xác nhận",
  },
  {
    id: "LS004",
    bienSo: "51C-321.09",
    doChinhXac: 98.8,
    thoiGian: "2026-03-20 08:05:44",
    loaiXe: "Ô tô con",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Thành công",
  },
  {
    id: "LS005",
    bienSo: "N/A",
    doChinhXac: 0,
    thoiGian: "2026-03-20 08:10:00",
    loaiXe: "Xe máy",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Thất bại",
  },
  {
    id: "LS006",
    bienSo: "77H-111.22",
    doChinhXac: 96.3,
    thoiGian: "2026-03-20 08:30:00",
    loaiXe: "Xe máy",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Thành công",
  },
  {
    id: "LS007",
    bienSo: "43A-888.77",
    doChinhXac: 94.7,
    thoiGian: "2026-03-20 09:00:00",
    loaiXe: "Xe buýt",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Thành công",
  },
  {
    id: "LS008",
    bienSo: "51D-567.34",
    doChinhXac: 99.1,
    thoiGian: "2026-03-20 09:15:20",
    loaiXe: "Ô tô con",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Thành công",
  },
  {
    id: "LS009",
    bienSo: "60B-999.11",
    doChinhXac: 93.4,
    thoiGian: "2026-03-20 09:45:00",
    loaiXe: "Xe máy",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Thành công",
  },
  {
    id: "LS010",
    bienSo: "51F-234.56",
    doChinhXac: 97.8,
    thoiGian: "2026-03-20 10:00:00",
    loaiXe: "Ô tô con",
    moHinhSuDung: "CNN + SVM",
    trangThai: "Thành công",
  },
];

// Dữ liệu ô giữ xe mẫu
export const danhSachOGiuXe: OGiuXe[] = [
  // Khu A - Tầng 1 - Ô tô
  { id: "A101", soO: "A-101", tang: 1, khu: "A", trangThai: "co_xe", bienSo: "51A-123.45", thoiGianVao: "07:15", loaiXe: "Ô tô con" },
  { id: "A102", soO: "A-102", tang: 1, khu: "A", trangThai: "co_xe", bienSo: "51C-321.09", thoiGianVao: "08:05", loaiXe: "Ô tô con" },
  { id: "A103", soO: "A-103", tang: 1, khu: "A", trangThai: "co_xe", bienSo: "51D-567.34", thoiGianVao: "09:15", loaiXe: "Ô tô con" },
  { id: "A104", soO: "A-104", tang: 1, khu: "A", trangThai: "co_xe", bienSo: "51F-234.56", thoiGianVao: "10:00", loaiXe: "Ô tô con" },
  { id: "A105", soO: "A-105", tang: 1, khu: "A", trangThai: "trong" },
  { id: "A106", soO: "A-106", tang: 1, khu: "A", trangThai: "trong" },
  { id: "A107", soO: "A-107", tang: 1, khu: "A", trangThai: "dat_cho" },
  { id: "A108", soO: "A-108", tang: 1, khu: "A", trangThai: "trong" },
  { id: "A109", soO: "A-109", tang: 1, khu: "A", trangThai: "trong" },
  { id: "A110", soO: "A-110", tang: 1, khu: "A", trangThai: "trong" },

  // Khu B - Tầng 2 - Xe máy
  { id: "B201", soO: "B-201", tang: 2, khu: "B", trangThai: "co_xe", bienSo: "59B-678.90", thoiGianVao: "07:30", loaiXe: "Xe máy" },
  { id: "B202", soO: "B-202", tang: 2, khu: "B", trangThai: "trong" },
  { id: "B203", soO: "B-203", tang: 2, khu: "B", trangThai: "trong" },
  { id: "B204", soO: "B-204", tang: 2, khu: "B", trangThai: "dat_cho" },
  { id: "B205", soO: "B-205", tang: 2, khu: "B", trangThai: "co_xe", bienSo: "59B-678.90", thoiGianVao: "07:30", loaiXe: "Xe máy" },
  { id: "B206", soO: "B-206", tang: 2, khu: "B", trangThai: "trong" },
  { id: "B207", soO: "B-207", tang: 2, khu: "B", trangThai: "co_xe", bienSo: "77H-111.22", thoiGianVao: "08:30", loaiXe: "Xe máy" },
  { id: "B208", soO: "B-208", tang: 2, khu: "B", trangThai: "trong" },
  { id: "B209", soO: "B-209", tang: 2, khu: "B", trangThai: "trong" },
  { id: "B210", soO: "B-210", tang: 2, khu: "B", trangThai: "co_xe", bienSo: "29A-777.88", thoiGianVao: "10:30", loaiXe: "Xe máy" },

  // Khu C - Tầng 3 - Xe tải/Xe buýt
  { id: "C301", soO: "C-301", tang: 3, khu: "C", trangThai: "co_xe", bienSo: "43A-888.77", thoiGianVao: "09:00", loaiXe: "Xe buýt" },
  { id: "C302", soO: "C-302", tang: 3, khu: "C", trangThai: "trong" },
  { id: "C303", soO: "C-303", tang: 3, khu: "C", trangThai: "trong" },
  { id: "C304", soO: "C-304", tang: 3, khu: "C", trangThai: "dat_cho" },
  { id: "C305", soO: "C-305", tang: 3, khu: "C", trangThai: "trong" },
];

// Dữ liệu biểu đồ xe vào ra theo giờ
export const duLieuTheoGio = [
  { gio: "06:00", vao: 2, ra: 0 },
  { gio: "07:00", vao: 5, ra: 1 },
  { gio: "08:00", vao: 8, ra: 3 },
  { gio: "09:00", vao: 6, ra: 4 },
  { gio: "10:00", vao: 4, ra: 5 },
  { gio: "11:00", vao: 3, ra: 6 },
  { gio: "12:00", vao: 7, ra: 4 },
  { gio: "13:00", vao: 5, ra: 3 },
  { gio: "14:00", vao: 6, ra: 4 },
  { gio: "15:00", vao: 4, ra: 7 },
  { gio: "16:00", vao: 3, ra: 9 },
  { gio: "17:00", vao: 2, ra: 8 },
];

export const duLieuTheoNgay = [
  { ngay: "T2 14/03", doanhThu: 1250000, soXe: 87 },
  { ngay: "T3 15/03", doanhThu: 1380000, soXe: 95 },
  { ngay: "T4 16/03", doanhThu: 1120000, soXe: 78 },
  { ngay: "T5 17/03", doanhThu: 1450000, soXe: 101 },
  { ngay: "T6 18/03", doanhThu: 1680000, soXe: 118 },
  { ngay: "T7 19/03", doanhThu: 2100000, soXe: 145 },
  { ngay: "CN 20/03", doanhThu: 890000, soXe: 62 },
];

export const duLieuLoaiXe = [
  { ten: "Xe máy", soLuong: 245, mau: "#4FC3F7" },
  { ten: "Ô tô con", soLuong: 189, mau: "#81C995" },
  { ten: "Xe tải", soLuong: 34, mau: "#FFB74D" },
  { ten: "Xe buýt", soLuong: 12, mau: "#F48FB1" },
];

// Giá vé mẫu
export const bangGiaPhi = [
  { loai: "Xe máy", giaTungGio: 2000, giaNgay: 15000, giaDem: 10000, giaThangs: 200000 },
  { loai: "Ô tô con", giaTungGio: 5000, giaNgay: 40000, giaDem: 30000, giaThangs: 800000 },
  { loai: "Xe tải (< 2 tấn)", giaTungGio: 8000, giaNgay: 60000, giaDem: 50000, giaThangs: 1200000 },
  { loai: "Xe tải (>= 2 tấn)", giaTungGio: 15000, giaNgay: 100000, giaDem: 80000, giaThangs: 2000000 },
  { loai: "Xe buýt", giaTungGio: 20000, giaNgay: 150000, giaDem: 100000, giaThangs: 3000000 },
];
