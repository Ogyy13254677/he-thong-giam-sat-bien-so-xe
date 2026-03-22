import { useState } from "react";
import { Search, Filter, CheckCircle, AlertTriangle, XCircle, Download } from "lucide-react";
import { lichSuNhanDien as duLieuMau } from "../data/mockData";

const VS = {
  bg: "#1E1E1E", card: "#252526", border: "#3C3C3C",
  blue: "#007ACC", blueLight: "#4FC3F7", text: "#CCCCCC",
  textDim: "#858585", success: "#4EC9B0", warning: "#FFB74D",
  error: "#F44747", purple: "#C792EA",
};

const mauTrangThai: Record<string, { mauChu: string; Icon: React.ElementType }> = {
  "Thành công": { mauChu: VS.success, Icon: CheckCircle },
  "Cần xác nhận": { mauChu: VS.warning, Icon: AlertTriangle },
  "Thất bại": { mauChu: VS.error, Icon: XCircle },
};

export function LichSuNhanDien() {
  const [tuKhoa, setTuKhoa] = useState("");
  const [locTrangThai, setLocTrangThai] = useState("Tất cả");
  const [locLoai, setLocLoai] = useState("Tất cả");

  const danhSachLoc = duLieuMau.filter((ls) => {
    const hopTuKhoa = tuKhoa === "" || ls.bienSo.toLowerCase().includes(tuKhoa.toLowerCase());
    const hopTrangThai = locTrangThai === "Tất cả" || ls.trangThai === locTrangThai;
    const hopLoai = locLoai === "Tất cả" || ls.loaiXe === locLoai;
    return hopTuKhoa && hopTrangThai && hopLoai;
  });

  const tongThanhCong = duLieuMau.filter((x) => x.trangThai === "Thành công").length;
  const tongCanXacNhan = duLieuMau.filter((x) => x.trangThai === "Cần xác nhận").length;
  const tongThatBai = duLieuMau.filter((x) => x.trangThai === "Thất bại").length;
  const trungBinhChinhXac = duLieuMau.filter((x) => x.doChinhXac > 0).reduce((s, x) => s + x.doChinhXac, 0) / duLieuMau.filter((x) => x.doChinhXac > 0).length;

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: VS.text }}>Lịch Sử Nhận Diện</h1>
          <p className="text-sm mt-1" style={{ color: VS.textDim }}>
            Toàn bộ lịch sử nhận diện biển số xe của hệ thống AI
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded text-sm" style={{ backgroundColor: "#3C3C3C", color: VS.text }}>
          <Download size={14} /> Xuất CSV
        </button>
      </div>

      {/* THẺ THỐNG KÊ NHANH */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { nhan: "Tổng nhận diện", gia_tri: duLieuMau.length, mau: VS.blueLight },
          { nhan: "Thành công", gia_tri: tongThanhCong, mau: VS.success },
          { nhan: "Cần xác nhận", gia_tri: tongCanXacNhan, mau: VS.warning },
          { nhan: "Độ chính xác TB", gia_tri: `${trungBinhChinhXac.toFixed(1)}%`, mau: VS.purple },
        ].map(({ nhan, gia_tri, mau }) => (
          <div key={nhan} className="rounded-lg p-3" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <div className="text-xs mb-1" style={{ color: VS.textDim }}>{nhan}</div>
            <div className="text-2xl font-bold" style={{ color: mau }}>{gia_tri}</div>
          </div>
        ))}
      </div>

      {/* BỘ LỌC */}
      <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
        <div className="flex items-center gap-2 flex-1" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, borderRadius: 6, padding: "0 12px" }}>
          <Search size={14} style={{ color: VS.textDim }} />
          <input
            type="text"
            placeholder="Tìm theo biển số..."
            value={tuKhoa}
            onChange={(e) => setTuKhoa(e.target.value)}
            className="flex-1 py-2 text-sm bg-transparent outline-none"
            style={{ color: VS.text }}
          />
        </div>
        <Filter size={14} style={{ color: VS.textDim }} />
        <select
          value={locTrangThai}
          onChange={(e) => setLocTrangThai(e.target.value)}
          className="px-3 py-2 rounded text-sm outline-none"
          style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}
        >
          <option>Tất cả</option>
          <option>Thành công</option>
          <option>Cần xác nhận</option>
          <option>Thất bại</option>
        </select>
        <select
          value={locLoai}
          onChange={(e) => setLocLoai(e.target.value)}
          className="px-3 py-2 rounded text-sm outline-none"
          style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}
        >
          <option>Tất cả</option>
          <option>Xe máy</option>
          <option>Ô tô con</option>
          <option>Xe tải</option>
          <option>Xe buýt</option>
        </select>
      </div>

      {/* BẢNG LỊCH SỬ */}
      <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: "#2A2D2E", borderBottom: `1px solid ${VS.border}` }}>
              {["Mã", "Biển Số Nhận Diện", "Loại Xe", "Thời Gian", "Mô Hình AI", "Độ Chính Xác", "Trạng Thái", "Hành Động"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold tracking-wide" style={{ color: VS.textDim }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {danhSachLoc.map((ls, idx) => {
              const { mauChu, Icon } = mauTrangThai[ls.trangThai];
              return (
                <tr
                  key={ls.id}
                  style={{ borderBottom: `1px solid #2A2A2A`, backgroundColor: idx % 2 === 0 ? "transparent" : "#222222" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#2A2D2E")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = idx % 2 === 0 ? "transparent" : "#222222")}
                >
                  <td className="px-4 py-3" style={{ color: VS.textDim }}>{ls.id}</td>
                  <td className="px-4 py-3">
                    {ls.bienSo === "N/A" ? (
                      <span style={{ color: VS.error }}>Không nhận diện được</span>
                    ) : (
                      <span className="font-mono font-bold" style={{ color: VS.blueLight }}>{ls.bienSo}</span>
                    )}
                  </td>
                  <td className="px-4 py-3" style={{ color: VS.text }}>{ls.loaiXe}</td>
                  <td className="px-4 py-3" style={{ color: VS.textDim }}>{ls.thoiGian}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-xs" style={{ backgroundColor: "#2A1A3A", color: VS.purple }}>
                      {ls.moHinhSuDung}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {ls.doChinhXac > 0 ? (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 rounded-full overflow-hidden" style={{ height: 4, backgroundColor: "#1E1E1E", width: 60 }}>
                          <div
                            className="rounded-full h-full"
                            style={{
                              width: `${ls.doChinhXac}%`,
                              backgroundColor: ls.doChinhXac >= 90 ? VS.success : ls.doChinhXac >= 70 ? VS.warning : VS.error,
                            }}
                          />
                        </div>
                        <span style={{ color: ls.doChinhXac >= 90 ? VS.success : ls.doChinhXac >= 70 ? VS.warning : VS.error, fontSize: 12 }}>
                          {ls.doChinhXac}%
                        </span>
                      </div>
                    ) : (
                      <span style={{ color: VS.error }}>—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Icon size={13} style={{ color: mauChu }} />
                      <span className="text-xs" style={{ color: mauChu }}>{ls.trangThai}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {ls.trangThai === "Cần xác nhận" && (
                      <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: "#2A2200", color: VS.warning, border: `1px solid ${VS.warning}` }}>
                        Xác nhận
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="px-4 py-2 flex items-center justify-between" style={{ borderTop: `1px solid ${VS.border}`, backgroundColor: "#2A2D2E" }}>
          <span className="text-xs" style={{ color: VS.textDim }}>Hiển thị {danhSachLoc.length} / {duLieuMau.length} bản ghi</span>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: VS.textDim }}>Tỉ lệ thành công:</span>
            <span className="text-xs font-bold" style={{ color: VS.success }}>{Math.round((tongThanhCong / duLieuMau.length) * 100)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
