import { useState } from "react";
import { Plus, Search, Edit, Trash2, Car, X, Save, Filter, Eye } from "lucide-react";
import { danhSachPhuongTien as duLieuMau, PhuongTien, LoaiXe } from "../data/mockData";

const VS = {
  bg: "#1E1E1E", card: "#252526", border: "#3C3C3C",
  blue: "#007ACC", blueLight: "#4FC3F7", text: "#CCCCCC",
  textDim: "#858585", success: "#4EC9B0", warning: "#FFB74D",
  error: "#F44747", purple: "#C792EA",
};

const loaiXeTuyChon: LoaiXe[] = ["Xe máy", "Ô tô con", "Xe tải", "Xe buýt"];

const mauTrangThai: Record<string, string> = {
  "Đang trong bãi": VS.success,
  "Đã ra": VS.textDim,
  "Vi phạm": VS.error,
};

export function QuanLyPhuongTien() {
  const [danhSach, setDanhSach] = useState<PhuongTien[]>(duLieuMau);
  const [tuKhoa, setTuKhoa] = useState("");
  const [locLoai, setLocLoai] = useState<string>("Tất cả");
  const [locTrangThai, setLocTrangThai] = useState<string>("Tất cả");
  const [hienModal, setHienModal] = useState(false);
  const [xeChon, setXeChon] = useState<PhuongTien | null>(null);
  const [xeXem, setXeXem] = useState<PhuongTien | null>(null);
  const [xeXoa, setXeXoa] = useState<PhuongTien | null>(null);
  const [form, setForm] = useState<Partial<PhuongTien>>({});

  const danhSachLoc = danhSach.filter((xe) => {
    const hopTuKhoa =
      tuKhoa === "" ||
      xe.bienSo.toLowerCase().includes(tuKhoa.toLowerCase()) ||
      xe.chuXe.toLowerCase().includes(tuKhoa.toLowerCase()) ||
      xe.soDienThoai.includes(tuKhoa);
    const hopLoai = locLoai === "Tất cả" || xe.loaiXe === locLoai;
    const hopTrangThai = locTrangThai === "Tất cả" || xe.trangThai === locTrangThai;
    return hopTuKhoa && hopLoai && hopTrangThai;
  });

  const moModalThem = () => {
    setXeChon(null);
    setForm({ trangThai: "Đang trong bãi", loaiXe: "Ô tô con", thoiGianVao: new Date().toISOString().slice(0, 16).replace("T", " ") });
    setHienModal(true);
  };

  const moModalSua = (xe: PhuongTien) => {
    setXeChon(xe);
    setForm({ ...xe });
    setHienModal(true);
  };

  const luuXe = () => {
    if (!form.bienSo || !form.chuXe) return;
    if (xeChon) {
      setDanhSach((prev) => prev.map((x) => (x.id === xeChon.id ? { ...x, ...form } as PhuongTien : x)));
    } else {
      const moi: PhuongTien = {
        id: `PT${String(danhSach.length + 1).padStart(3, "0")}`,
        bienSo: form.bienSo!,
        loaiXe: form.loaiXe as LoaiXe || "Ô tô con",
        chuXe: form.chuXe!,
        soDienThoai: form.soDienThoai || "",
        thoiGianVao: form.thoiGianVao || new Date().toISOString().slice(0, 16).replace("T", " "),
        trangThai: "Đang trong bãi",
        viTriO: form.viTriO,
        mauXe: form.mauXe,
        ghiChu: form.ghiChu,
      };
      setDanhSach((prev) => [moi, ...prev]);
    }
    setHienModal(false);
  };

  const xoaXe = (xe: PhuongTien) => {
    setDanhSach((prev) => prev.filter((x) => x.id !== xe.id));
    setXeXoa(null);
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: VS.text }}>Quản Lý Phương Tiện</h1>
          <p className="text-sm mt-1" style={{ color: VS.textDim }}>
            Tổng: <span style={{ color: VS.blueLight }}>{danhSach.length}</span> phương tiện •
            Đang trong bãi: <span style={{ color: VS.success }}>{danhSach.filter((x) => x.trangThai === "Đang trong bãi").length}</span> •
            Đã ra: <span style={{ color: VS.textDim }}>{danhSach.filter((x) => x.trangThai === "Đã ra").length}</span>
          </p>
        </div>
        <button
          onClick={moModalThem}
          className="flex items-center gap-2 px-4 py-2 rounded text-sm"
          style={{ backgroundColor: VS.blue, color: "#FFF" }}
        >
          <Plus size={16} /> Thêm Phương Tiện
        </button>
      </div>

      {/* BỘ LỌC */}
      <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
        <div className="flex items-center gap-2 flex-1" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, borderRadius: 6, padding: "0 12px" }}>
          <Search size={14} style={{ color: VS.textDim }} />
          <input
            type="text"
            placeholder="Tìm biển số, chủ xe, số điện thoại..."
            value={tuKhoa}
            onChange={(e) => setTuKhoa(e.target.value)}
            className="flex-1 py-2 text-sm bg-transparent outline-none"
            style={{ color: VS.text }}
          />
        </div>
        <Filter size={14} style={{ color: VS.textDim }} />
        <select
          value={locLoai}
          onChange={(e) => setLocLoai(e.target.value)}
          className="px-3 py-2 rounded text-sm outline-none"
          style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}
        >
          <option>Tất cả</option>
          {loaiXeTuyChon.map((l) => <option key={l}>{l}</option>)}
        </select>
        <select
          value={locTrangThai}
          onChange={(e) => setLocTrangThai(e.target.value)}
          className="px-3 py-2 rounded text-sm outline-none"
          style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}
        >
          <option>Tất cả</option>
          <option>Đang trong bãi</option>
          <option>Đã ra</option>
          <option>Vi phạm</option>
        </select>
      </div>

      {/* BẢNG DỮ LIỆU */}
      <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: "#2A2D2E", borderBottom: `1px solid ${VS.border}` }}>
                {["Mã", "Biển Số", "Loại Xe", "Chủ Xe", "SĐT", "Giờ Vào", "Giờ Ra", "Vị Trí Ô", "Phí (₫)", "Trạng Thái", "Thao Tác"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold tracking-wide" style={{ color: VS.textDim }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {danhSachLoc.map((xe, idx) => (
                <tr
                  key={xe.id}
                  style={{ borderBottom: `1px solid #2A2A2A`, backgroundColor: idx % 2 === 0 ? "transparent" : "#222222" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#2A2D2E")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = idx % 2 === 0 ? "transparent" : "#222222")}
                >
                  <td className="px-4 py-3" style={{ color: VS.textDim }}>{xe.id}</td>
                  <td className="px-4 py-3">
                    <span className="font-mono font-bold" style={{ color: VS.blueLight }}>{xe.bienSo}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1">
                      <Car size={12} style={{ color: VS.textDim }} />
                      <span style={{ color: VS.text }}>{xe.loaiXe}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3" style={{ color: VS.text }}>{xe.chuXe}</td>
                  <td className="px-4 py-3" style={{ color: VS.textDim }}>{xe.soDienThoai}</td>
                  <td className="px-4 py-3" style={{ color: VS.text }}>{xe.thoiGianVao.split(" ")[1]}</td>
                  <td className="px-4 py-3" style={{ color: VS.textDim }}>{xe.thoiGianRa?.split(" ")[1] ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-xs" style={{ backgroundColor: "#094771", color: VS.blueLight }}>
                      {xe.viTriO ?? "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3" style={{ color: xe.soTienPhi ? VS.warning : VS.textDim }}>
                    {xe.soTienPhi ? xe.soTienPhi.toLocaleString("vi-VN") : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded text-xs" style={{ backgroundColor: `${mauTrangThai[xe.trangThai]}22`, color: mauTrangThai[xe.trangThai] }}>
                      {xe.trangThai}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setXeXem(xe)} className="p-1.5 rounded" style={{ color: VS.textDim }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = VS.blueLight)}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = VS.textDim)}
                      ><Eye size={14} /></button>
                      <button onClick={() => moModalSua(xe)} className="p-1.5 rounded" style={{ color: VS.textDim }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = VS.warning)}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = VS.textDim)}
                      ><Edit size={14} /></button>
                      <button onClick={() => setXeXoa(xe)} className="p-1.5 rounded" style={{ color: VS.textDim }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = VS.error)}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = VS.textDim)}
                      ><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {danhSachLoc.length === 0 && (
            <div className="text-center py-12" style={{ color: VS.textDim }}>
              Không tìm thấy phương tiện phù hợp
            </div>
          )}
        </div>
        <div className="px-4 py-2 flex items-center justify-between" style={{ borderTop: `1px solid ${VS.border}`, backgroundColor: "#2A2D2E" }}>
          <span className="text-xs" style={{ color: VS.textDim }}>Hiển thị {danhSachLoc.length} / {danhSach.length} bản ghi</span>
        </div>
      </div>

      {/* MODAL THÊM/SỬA */}
      {hienModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
          <div className="rounded-lg w-full max-w-lg p-6 space-y-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold" style={{ color: VS.text }}>
                {xeChon ? "Chỉnh Sửa Phương Tiện" : "Thêm Phương Tiện Mới"}
              </h2>
              <button onClick={() => setHienModal(false)} style={{ color: VS.textDim }}><X size={18} /></button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { nhan: "Biển số xe *", key: "bienSo", placeholder: "51A-123.45" },
                { nhan: "Chủ xe *", key: "chuXe", placeholder: "Nguyễn Văn A" },
                { nhan: "Số điện thoại", key: "soDienThoai", placeholder: "0901234567" },
                { nhan: "Màu xe", key: "mauXe", placeholder: "Trắng, Đen..." },
                { nhan: "Vị trí ô", key: "viTriO", placeholder: "A-101" },
                { nhan: "Ghi chú", key: "ghiChu", placeholder: "..." },
              ].map(({ nhan, key, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs mb-1" style={{ color: VS.textDim }}>{nhan}</label>
                  <input
                    type="text"
                    placeholder={placeholder}
                    value={(form as Record<string, string>)[key] || ""}
                    onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
                    className="w-full px-3 py-2 rounded text-sm outline-none"
                    style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs mb-1" style={{ color: VS.textDim }}>Loại xe *</label>
                <select
                  value={form.loaiXe || "Ô tô con"}
                  onChange={(e) => setForm((prev) => ({ ...prev, loaiXe: e.target.value as LoaiXe }))}
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}
                >
                  {loaiXeTuyChon.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs mb-1" style={{ color: VS.textDim }}>Thời gian vào</label>
                <input
                  type="text"
                  value={form.thoiGianVao || ""}
                  onChange={(e) => setForm((prev) => ({ ...prev, thoiGianVao: e.target.value }))}
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}
                />
              </div>
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <button onClick={() => setHienModal(false)} className="px-4 py-2 rounded text-sm" style={{ backgroundColor: "#3C3C3C", color: VS.text }}>
                Hủy
              </button>
              <button onClick={luuXe} className="flex items-center gap-2 px-4 py-2 rounded text-sm" style={{ backgroundColor: VS.blue, color: "#FFF" }}>
                <Save size={14} /> Lưu Lại
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL XEM CHI TIẾT */}
      {xeXem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
          <div className="rounded-lg w-full max-w-md p-6 space-y-3" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold" style={{ color: VS.text }}>Chi Tiết Phương Tiện</h2>
              <button onClick={() => setXeXem(null)} style={{ color: VS.textDim }}><X size={18} /></button>
            </div>
            <div className="rounded-lg p-3 text-center mb-4" style={{ backgroundColor: "#FFF" }}>
              <div className="font-bold" style={{ color: "#000", fontSize: 24, fontFamily: "monospace" }}>{xeXem.bienSo}</div>
            </div>
            {Object.entries({
              "Mã phương tiện": xeXem.id,
              "Loại xe": xeXem.loaiXe,
              "Chủ xe": xeXem.chuXe,
              "Số điện thoại": xeXem.soDienThoai,
              "Màu xe": xeXem.mauXe || "—",
              "Vị trí ô": xeXem.viTriO || "—",
              "Thời gian vào": xeXem.thoiGianVao,
              "Thời gian ra": xeXem.thoiGianRa || "Chưa ra",
              "Phí gửi xe": xeXem.soTienPhi ? `${xeXem.soTienPhi.toLocaleString("vi-VN")} ₫` : "Chưa tính",
              "Trạng thái": xeXem.trangThai,
              "Ghi chú": xeXem.ghiChu || "—",
            }).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-1.5 border-b" style={{ borderColor: "#2A2A2A" }}>
                <span className="text-xs" style={{ color: VS.textDim }}>{k}</span>
                <span className="text-xs" style={{ color: VS.text }}>{v as string}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* XÁC NHẬN XÓA */}
      {xeXoa && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
          <div className="rounded-lg w-full max-w-sm p-6" style={{ backgroundColor: VS.card, border: `1px solid ${VS.error}` }}>
            <h2 className="text-base font-semibold mb-2" style={{ color: VS.error }}>Xác Nhận Xóa</h2>
            <p className="text-sm mb-4" style={{ color: VS.text }}>
              Bạn có chắc muốn xóa phương tiện <strong style={{ color: VS.blueLight }}>{xeXoa.bienSo}</strong> không? Hành động này không thể hoàn tác.
            </p>
            <div className="flex gap-2 justify-end">
              <button onClick={() => setXeXoa(null)} className="px-4 py-2 rounded text-sm" style={{ backgroundColor: "#3C3C3C", color: VS.text }}>Hủy</button>
              <button onClick={() => xoaXe(xeXoa)} className="px-4 py-2 rounded text-sm" style={{ backgroundColor: VS.error, color: "#FFF" }}>Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
