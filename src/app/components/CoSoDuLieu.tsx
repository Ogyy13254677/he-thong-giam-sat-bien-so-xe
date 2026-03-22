import { useState } from "react";
import { Database, Table, Play, RefreshCw, Copy, Check } from "lucide-react";

const VS = {
  bg: "#1E1E1E", card: "#252526", border: "#3C3C3C",
  blue: "#007ACC", blueLight: "#4FC3F7", text: "#CCCCCC",
  textDim: "#858585", success: "#4EC9B0", warning: "#FFB74D",
  error: "#F44747", purple: "#C792EA", green: "#608B4E",
  orange: "#CE9178", yellow: "#DCDCAA",
};

const bangCSDL = [
  {
    ten: "bien_so_xe",
    moTa: "Lưu thông tin biển số xe đã nhận diện",
    soLuong: 480,
    cot: [
      { ten: "id", kieu: "INT", khoa: "PK", moTa: "Khóa chính tự tăng" },
      { ten: "bien_so", kieu: "VARCHAR(20)", khoa: "UQ", moTa: "Biển số xe (VD: 51A-123.45)" },
      { ten: "loai_xe", kieu: "ENUM", khoa: "", moTa: "Loại xe: xe_may, o_to, xe_tai, xe_buyt" },
      { ten: "hinh_anh_path", kieu: "VARCHAR(255)", khoa: "", moTa: "Đường dẫn ảnh biển số" },
      { ten: "do_chinh_xac", kieu: "FLOAT", khoa: "", moTa: "Độ chính xác nhận diện (%)" },
      { ten: "tinh_thanh", kieu: "VARCHAR(100)", khoa: "", moTa: "Tỉnh/thành phố đăng ký" },
      { ten: "tao_luc", kieu: "DATETIME", khoa: "", moTa: "Thời điểm nhận diện" },
    ],
  },
  {
    ten: "phuong_tien",
    moTa: "Thông tin chủ phương tiện",
    soLuong: 312,
    cot: [
      { ten: "id", kieu: "INT", khoa: "PK", moTa: "Khóa chính tự tăng" },
      { ten: "bien_so_id", kieu: "INT", khoa: "FK", moTa: "Khóa ngoại → bien_so_xe.id" },
      { ten: "chu_xe", kieu: "VARCHAR(100)", khoa: "", moTa: "Tên chủ xe" },
      { ten: "so_dien_thoai", kieu: "VARCHAR(15)", khoa: "", moTa: "Số điện thoại liên hệ" },
      { ten: "mau_xe", kieu: "VARCHAR(50)", khoa: "", moTa: "Màu sắc phương tiện" },
      { ten: "ghi_chu", kieu: "TEXT", khoa: "", moTa: "Ghi chú thêm" },
    ],
  },
  {
    ten: "luot_giu_xe",
    moTa: "Lịch sử vào ra bãi giữ xe",
    soLuong: 2847,
    cot: [
      { ten: "id", kieu: "INT", khoa: "PK", moTa: "Khóa chính tự tăng" },
      { ten: "phuong_tien_id", kieu: "INT", khoa: "FK", moTa: "Khóa ngoại → phuong_tien.id" },
      { ten: "o_giu_xe_id", kieu: "INT", khoa: "FK", moTa: "Khóa ngoại → o_giu_xe.id" },
      { ten: "thoi_gian_vao", kieu: "DATETIME", khoa: "", moTa: "Thời điểm xe vào bãi" },
      { ten: "thoi_gian_ra", kieu: "DATETIME", khoa: "", moTa: "Thời điểm xe ra (NULL nếu còn)" },
      { ten: "so_tien_phi", kieu: "DECIMAL(10,0)", khoa: "", moTa: "Phí gửi xe tính bằng VNĐ" },
      { ten: "hinh_vao", kieu: "VARCHAR(255)", khoa: "", moTa: "Ảnh camera cổng vào" },
      { ten: "hinh_ra", kieu: "VARCHAR(255)", khoa: "", moTa: "Ảnh camera cổng ra" },
      { ten: "nhan_vien_id", kieu: "INT", khoa: "FK", moTa: "Nhân viên xử lý (nếu thủ công)" },
    ],
  },
  {
    ten: "o_giu_xe",
    moTa: "Sơ đồ và trạng thái ô giữ xe",
    soLuong: 25,
    cot: [
      { ten: "id", kieu: "INT", khoa: "PK", moTa: "Khóa chính tự tăng" },
      { ten: "so_o", kieu: "VARCHAR(10)", khoa: "UQ", moTa: "Số ô (VD: A-101, B-205)" },
      { ten: "tang", kieu: "TINYINT", khoa: "", moTa: "Tầng: 1, 2, 3..." },
      { ten: "khu", kieu: "CHAR(1)", khoa: "", moTa: "Khu vực: A, B, C..." },
      { ten: "trang_thai", kieu: "ENUM", khoa: "", moTa: "trong / co_xe / dat_cho" },
      { ten: "loai_xe_phu_hop", kieu: "ENUM", khoa: "", moTa: "Loại xe phù hợp cho ô này" },
    ],
  },
  {
    ten: "nhan_vien",
    moTa: "Tài khoản và phân quyền nhân viên",
    soLuong: 8,
    cot: [
      { ten: "id", kieu: "INT", khoa: "PK", moTa: "Khóa chính tự tăng" },
      { ten: "ten_dang_nhap", kieu: "VARCHAR(50)", khoa: "UQ", moTa: "Tên đăng nhập" },
      { ten: "mat_khau_hash", kieu: "VARCHAR(255)", khoa: "", moTa: "Mật khẩu đã mã hóa bcrypt" },
      { ten: "ho_ten", kieu: "VARCHAR(100)", khoa: "", moTa: "Họ và tên đầy đủ" },
      { ten: "vai_tro", kieu: "ENUM", khoa: "", moTa: "quan_tri / nhan_vien / bao_ve" },
      { ten: "trang_thai", kieu: "TINYINT(1)", khoa: "", moTa: "1=Hoạt động, 0=Khóa" },
    ],
  },
  {
    ten: "lich_su_nhan_dien",
    moTa: "Log toàn bộ lần nhận diện AI",
    soLuong: 9831,
    cot: [
      { ten: "id", kieu: "INT", khoa: "PK", moTa: "Khóa chính tự tăng" },
      { ten: "bien_so_nhan_duoc", kieu: "VARCHAR(20)", khoa: "", moTa: "Biển số AI nhận diện" },
      { ten: "do_chinh_xac", kieu: "FLOAT", khoa: "", moTa: "Phần trăm độ chính xác" },
      { ten: "mo_hinh_su_dung", kieu: "VARCHAR(50)", khoa: "", moTa: "Tên mô hình AI (CNN+SVM)" },
      { ten: "trang_thai", kieu: "ENUM", khoa: "", moTa: "thanh_cong / that_bai / can_xac_nhan" },
      { ten: "thoi_gian", kieu: "DATETIME", khoa: "", moTa: "Thời điểm nhận diện" },
      { ten: "camera_id", kieu: "INT", khoa: "", moTa: "Camera nào thực hiện nhận diện" },
    ],
  },
];

const querySoSanh = [
  {
    ten: "Xe đang trong bãi",
    sql: `SELECT p.id, b.bien_so, p.chu_xe, o.so_o, l.thoi_gian_vao
FROM luot_giu_xe l
JOIN phuong_tien p ON l.phuong_tien_id = p.id
JOIN bien_so_xe b ON p.bien_so_id = b.id
JOIN o_giu_xe o ON l.o_giu_xe_id = o.id
WHERE l.thoi_gian_ra IS NULL
ORDER BY l.thoi_gian_vao DESC;`,
  },
  {
    ten: "Doanh thu theo ngày",
    sql: `SELECT DATE(thoi_gian_vao) AS ngay,
       COUNT(*) AS so_luot,
       SUM(so_tien_phi) AS tong_thu
FROM luot_giu_xe
WHERE thoi_gian_ra IS NOT NULL
GROUP BY ngay
ORDER BY ngay DESC
LIMIT 30;`,
  },
  {
    ten: "Thống kê loại xe",
    sql: `SELECT b.loai_xe,
       COUNT(*) AS so_luong,
       ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM bien_so_xe), 2) AS phan_tram
FROM bien_so_xe b
GROUP BY b.loai_xe
ORDER BY so_luong DESC;`,
  },
  {
    ten: "Độ chính xác AI",
    sql: `SELECT mo_hinh_su_dung,
       COUNT(*) AS tong,
       SUM(CASE WHEN trang_thai = 'thanh_cong' THEN 1 ELSE 0 END) AS thanh_cong,
       ROUND(AVG(do_chinh_xac), 2) AS do_cx_tb
FROM lich_su_nhan_dien
GROUP BY mo_hinh_su_dung;`,
  },
];

function CodeBlock({ code }: { code: string }) {
  const [daCopy, setDaCopy] = useState(false);

  const saoChe = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setDaCopy(true);
      setTimeout(() => setDaCopy(false), 2000);
    } catch {}
  };

  const highlight = (sql: string) => {
    const tuKhoaSQL = /\b(SELECT|FROM|JOIN|WHERE|ORDER BY|GROUP BY|COUNT|SUM|ROUND|AVG|LIMIT|AND|OR|ON|AS|IS|NULL|NOT|CASE|WHEN|THEN|ELSE|END|DESC|ASC|DATE|LEFT|RIGHT|INNER|INSERT|UPDATE|DELETE|CREATE|TABLE|INDEX)\b/g;
    const chuoi = /('.*?')/g;
    const soChiSo = /\b(\d+\.?\d*)\b/g;

    return sql
      .replace(tuKhoaSQL, (m) => `<span style="color:#569CD6;font-weight:bold">${m}</span>`)
      .replace(chuoi, (m) => `<span style="color:#CE9178">${m}</span>`)
      .replace(soChiSo, (m) => `<span style="color:#B5CEA8">${m}</span>`);
  };

  return (
    <div className="relative group rounded" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}` }}>
      <button
        onClick={saoChe}
        className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: "#3C3C3C", color: VS.textDim }}
      >
        {daCopy ? <Check size={11} style={{ color: VS.success }} /> : <Copy size={11} />}
        {daCopy ? "Đã sao chép" : "Sao chép"}
      </button>
      <pre
        className="p-4 overflow-x-auto text-xs leading-relaxed"
        style={{ color: VS.text, fontFamily: "'Consolas', 'Courier New', monospace" }}
        dangerouslySetInnerHTML={{ __html: highlight(code) }}
      />
    </div>
  );
}

const sqlTaoDatabase = `-- ================================================================
-- CƠ SỞ DỮ LIỆU: HỆ THỐNG NHẬN DIỆN BIỂN SỐ XE
-- Ngôn ngữ: MySQL 8.0+
-- Nhóm CNPM - Đề tài nghiên cứu
-- ================================================================

CREATE DATABASE IF NOT EXISTS nhan_dien_bien_so
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE nhan_dien_bien_so;

-- Bảng biển số xe đã nhận diện
CREATE TABLE bien_so_xe (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bien_so VARCHAR(20) NOT NULL UNIQUE,
  loai_xe ENUM('xe_may','o_to','xe_tai','xe_buyt') DEFAULT 'o_to',
  hinh_anh_path VARCHAR(255),
  do_chinh_xac FLOAT,
  tinh_thanh VARCHAR(100),
  tao_luc DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_bien_so (bien_so)
) ENGINE=InnoDB;

-- Bảng thông tin chủ phương tiện
CREATE TABLE phuong_tien (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bien_so_id INT NOT NULL,
  chu_xe VARCHAR(100),
  so_dien_thoai VARCHAR(15),
  mau_xe VARCHAR(50),
  ghi_chu TEXT,
  FOREIGN KEY (bien_so_id) REFERENCES bien_so_xe(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Bảng ô giữ xe
CREATE TABLE o_giu_xe (
  id INT AUTO_INCREMENT PRIMARY KEY,
  so_o VARCHAR(10) NOT NULL UNIQUE,
  tang TINYINT NOT NULL DEFAULT 1,
  khu CHAR(1) NOT NULL,
  trang_thai ENUM('trong','co_xe','dat_cho') DEFAULT 'trong',
  loai_xe_phu_hop ENUM('xe_may','o_to','xe_tai','xe_buyt') DEFAULT 'o_to'
) ENGINE=InnoDB;

-- Bảng lượt giữ xe (lịch sử vào/ra)
CREATE TABLE luot_giu_xe (
  id INT AUTO_INCREMENT PRIMARY KEY,
  phuong_tien_id INT NOT NULL,
  o_giu_xe_id INT NOT NULL,
  thoi_gian_vao DATETIME DEFAULT CURRENT_TIMESTAMP,
  thoi_gian_ra DATETIME,
  so_tien_phi DECIMAL(10,0),
  hinh_vao VARCHAR(255),
  hinh_ra VARCHAR(255),
  nhan_vien_id INT,
  FOREIGN KEY (phuong_tien_id) REFERENCES phuong_tien(id),
  FOREIGN KEY (o_giu_xe_id) REFERENCES o_giu_xe(id),
  INDEX idx_thoi_gian (thoi_gian_vao)
) ENGINE=InnoDB;

-- Bảng nhân viên
CREATE TABLE nhan_vien (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ten_dang_nhap VARCHAR(50) NOT NULL UNIQUE,
  mat_khau_hash VARCHAR(255) NOT NULL,
  ho_ten VARCHAR(100) NOT NULL,
  vai_tro ENUM('quan_tri','nhan_vien','bao_ve') DEFAULT 'nhan_vien',
  trang_thai TINYINT(1) DEFAULT 1,
  tao_luc DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Bảng lịch sử nhận diện AI
CREATE TABLE lich_su_nhan_dien (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bien_so_nhan_duoc VARCHAR(20),
  do_chinh_xac FLOAT,
  mo_hinh_su_dung VARCHAR(50) DEFAULT 'CNN+SVM',
  trang_thai ENUM('thanh_cong','that_bai','can_xac_nhan') DEFAULT 'thanh_cong',
  thoi_gian DATETIME DEFAULT CURRENT_TIMESTAMP,
  camera_id INT DEFAULT 1
) ENGINE=InnoDB;

-- Dữ liệu mẫu ban đầu
INSERT INTO nhan_vien (ten_dang_nhap, mat_khau_hash, ho_ten, vai_tro) VALUES
('admin', '$2y$10$...hash...', 'Quản Trị Viên', 'quan_tri'),
('nhanvien01', '$2y$10$...hash...', 'Nguyễn Văn A', 'nhan_vien');

INSERT INTO o_giu_xe (so_o, tang, khu, loai_xe_phu_hop) VALUES
('A-101', 1, 'A', 'o_to'), ('A-102', 1, 'A', 'o_to'), ('A-103', 1, 'A', 'o_to'),
('B-201', 2, 'B', 'xe_may'), ('B-202', 2, 'B', 'xe_may'),
('C-301', 3, 'C', 'xe_tai'), ('C-302', 3, 'C', 'xe_buyt');`;

export function CoSoDuLieu() {
  const [bangChon, setBangChon] = useState<string>("bien_so_xe");
  const [queryChon, setQueryChon] = useState<number>(0);
  const [tabHienTai, setTabHienTai] = useState<"cau_truc" | "sql_tao" | "truy_van">("cau_truc");

  const bangHienTai = bangCSDL.find((b) => b.ten === bangChon);

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-xl font-bold" style={{ color: VS.text }}>Cơ Sở Dữ Liệu</h1>
        <p className="text-sm mt-1" style={{ color: VS.textDim }}>
          Cấu trúc CSDL MySQL — Hệ thống nhận diện biển số xe
        </p>
      </div>

      {/* TAB */}
      <div className="flex gap-1 p-1 rounded-lg" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}`, width: "fit-content" }}>
        {[
          { key: "cau_truc", label: "Cấu Trúc Bảng" },
          { key: "sql_tao", label: "SQL Tạo Database" },
          { key: "truy_van", label: "Câu Truy Vấn Mẫu" },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTabHienTai(key as typeof tabHienTai)}
            className="px-4 py-2 rounded text-sm transition-all"
            style={{
              backgroundColor: tabHienTai === key ? "#094771" : "transparent",
              color: tabHienTai === key ? VS.blueLight : VS.textDim,
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {tabHienTai === "cau_truc" && (
        <div className="grid gap-4" style={{ gridTemplateColumns: "220px 1fr" }}>
          {/* DANH SÁCH BẢNG */}
          <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <div className="px-3 py-2 flex items-center gap-2" style={{ borderBottom: `1px solid ${VS.border}`, backgroundColor: "#2A2D2E" }}>
              <Database size={14} style={{ color: VS.blueLight }} />
              <span className="text-xs font-semibold" style={{ color: VS.text }}>nhan_dien_bien_so</span>
            </div>
            {bangCSDL.map((bang) => (
              <button
                key={bang.ten}
                onClick={() => setBangChon(bang.ten)}
                className="w-full flex items-center gap-2 px-3 py-2 text-left text-xs transition-colors"
                style={{
                  backgroundColor: bangChon === bang.ten ? "#094771" : "transparent",
                  color: bangChon === bang.ten ? VS.blueLight : VS.textDim,
                  borderBottom: `1px solid #2A2A2A`,
                }}
              >
                <Table size={12} style={{ flexShrink: 0 }} />
                <span className="truncate font-mono">{bang.ten}</span>
                <span className="ml-auto text-xs px-1 rounded" style={{ backgroundColor: "#3C3C3C", color: VS.textDim }}>
                  {bang.soLuong}
                </span>
              </button>
            ))}
          </div>

          {/* CHI TIẾT BẢNG */}
          {bangHienTai && (
            <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
              <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: `1px solid ${VS.border}`, backgroundColor: "#2A2D2E" }}>
                <div className="flex items-center gap-2">
                  <Table size={14} style={{ color: VS.blueLight }} />
                  <span className="text-sm font-mono font-semibold" style={{ color: VS.blueLight }}>{bangHienTai.ten}</span>
                </div>
                <span className="text-xs" style={{ color: VS.textDim }}>{bangHienTai.moTa}</span>
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ backgroundColor: "#222222", borderBottom: `1px solid ${VS.border}` }}>
                    {["Tên Cột", "Kiểu Dữ Liệu", "Khóa", "Mô Tả"].map((h) => (
                      <th key={h} className="text-left px-4 py-2 font-semibold" style={{ color: VS.textDim }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bangHienTai.cot.map((cot, idx) => (
                    <tr key={cot.ten} style={{ borderBottom: `1px solid #2A2A2A`, backgroundColor: idx % 2 === 0 ? "transparent" : "#222222" }}>
                      <td className="px-4 py-2.5 font-mono" style={{ color: VS.yellow }}>{cot.ten}</td>
                      <td className="px-4 py-2.5 font-mono" style={{ color: VS.orange }}>{cot.kieu}</td>
                      <td className="px-4 py-2.5">
                        {cot.khoa && (
                          <span className="px-1.5 py-0.5 rounded text-xs" style={{
                            backgroundColor: cot.khoa === "PK" ? "#2A1400" : cot.khoa === "FK" ? "#0D2A1E" : "#2A2200",
                            color: cot.khoa === "PK" ? VS.warning : cot.khoa === "FK" ? VS.success : VS.blueLight,
                          }}>
                            {cot.khoa}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-2.5" style={{ color: VS.textDim }}>{cot.moTa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tabHienTai === "sql_tao" && (
        <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: `1px solid ${VS.border}`, backgroundColor: "#2A2D2E" }}>
            <span className="text-sm font-semibold" style={{ color: VS.text }}>Script SQL Tạo Toàn Bộ Database</span>
            <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: "#094771", color: VS.blueLight }}>MySQL 8.0+</span>
          </div>
          <div className="p-4">
            <CodeBlock code={sqlTaoDatabase} />
          </div>
        </div>
      )}

      {tabHienTai === "truy_van" && (
        <div className="grid gap-4" style={{ gridTemplateColumns: "200px 1fr" }}>
          <div className="space-y-1">
            {querySoSanh.map((q, idx) => (
              <button
                key={idx}
                onClick={() => setQueryChon(idx)}
                className="w-full text-left px-3 py-2 rounded text-xs transition-all"
                style={{
                  backgroundColor: queryChon === idx ? "#094771" : "transparent",
                  color: queryChon === idx ? VS.blueLight : VS.textDim,
                  border: `1px solid ${queryChon === idx ? VS.blue : "transparent"}`,
                }}
              >
                {q.ten}
              </button>
            ))}
          </div>
          <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: `1px solid ${VS.border}`, backgroundColor: "#2A2D2E" }}>
              <span className="text-sm font-semibold" style={{ color: VS.text }}>{querySoSanh[queryChon].ten}</span>
              <button className="flex items-center gap-1 text-xs px-2 py-1 rounded" style={{ backgroundColor: "#4EC9B022", color: VS.success }}>
                <Play size={11} /> Chạy thử
              </button>
            </div>
            <div className="p-4">
              <CodeBlock code={querySoSanh[queryChon].sql} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
