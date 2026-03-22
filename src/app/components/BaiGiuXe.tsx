import { useState } from "react";
import { Car, Info, CheckSquare } from "lucide-react";
import { danhSachOGiuXe, OGiuXe } from "../data/mockData";

const VS = {
  bg: "#1E1E1E", card: "#252526", border: "#3C3C3C",
  blue: "#007ACC", blueLight: "#4FC3F7", text: "#CCCCCC",
  textDim: "#858585", success: "#4EC9B0", warning: "#FFB74D",
  error: "#F44747",
};

function OXe({ o, onClick, isChon }: { o: OGiuXe; onClick: (o: OGiuXe) => void; isChon: boolean }) {
  const mauNen = o.trangThai === "co_xe" ? "#0D2A1E" : o.trangThai === "dat_cho" ? "#2A2200" : "#1A2A3A";
  const mauVien = isChon ? VS.blue : o.trangThai === "co_xe" ? VS.success : o.trangThai === "dat_cho" ? VS.warning : "#2A4A6A";
  const mauChu = o.trangThai === "co_xe" ? VS.success : o.trangThai === "dat_cho" ? VS.warning : "#2A6A9A";

  return (
    <div
      onClick={() => onClick(o)}
      className="rounded cursor-pointer transition-all duration-150 flex flex-col items-center justify-center relative"
      style={{
        width: 80,
        height: 70,
        backgroundColor: mauNen,
        border: `2px solid ${mauVien}`,
        transform: isChon ? "scale(1.05)" : "scale(1)",
        boxShadow: isChon ? `0 0 12px ${VS.blue}66` : "none",
      }}
    >
      {o.trangThai === "co_xe" && (
        <Car size={20} style={{ color: mauChu, marginBottom: 2 }} />
      )}
      {o.trangThai === "dat_cho" && (
        <CheckSquare size={18} style={{ color: mauChu, marginBottom: 2 }} />
      )}
      {o.trangThai === "trong" && (
        <div style={{ width: 20, height: 20, border: `1px dashed ${mauChu}`, borderRadius: 3, marginBottom: 2 }} />
      )}
      <div className="text-xs font-mono" style={{ color: VS.text }}>{o.soO}</div>
      {o.bienSo && (
        <div className="text-xs font-mono" style={{ color: mauChu, fontSize: 9 }}>{o.bienSo}</div>
      )}
    </div>
  );
}

export function BaiGiuXe() {
  const [oChon, setOChon] = useState<OGiuXe | null>(null);
  const [tangHienTai, setTangHienTai] = useState<number>(1);
  const [danhSach] = useState<OGiuXe[]>(danhSachOGiuXe);

  const khuList = ["A", "B", "C"];
  const khuTuTang: Record<number, string> = { 1: "A", 2: "B", 3: "C" };
  const khuHienTai = khuTuTang[tangHienTai];

  const danhSachOHienTai = danhSach.filter((o) => o.khu === khuHienTai);

  const soTrong = danhSachOHienTai.filter((o) => o.trangThai === "trong").length;
  const soCoXe = danhSachOHienTai.filter((o) => o.trangThai === "co_xe").length;
  const soDatCho = danhSachOHienTai.filter((o) => o.trangThai === "dat_cho").length;
  const tongO = danhSachOHienTai.length;

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-xl font-bold" style={{ color: VS.text }}>Sơ Đồ Bãi Giữ Xe</h1>
        <p className="text-sm mt-1" style={{ color: VS.textDim }}>
          Hiển thị trạng thái ô xe theo thời gian thực
        </p>
      </div>

      {/* CHỌN TẦNG/KHU */}
      <div className="flex items-center gap-4">
        <span className="text-sm" style={{ color: VS.textDim }}>Khu / Tầng:</span>
        <div className="flex gap-1">
          {[1, 2, 3].map((t) => (
            <button
              key={t}
              onClick={() => { setTangHienTai(t); setOChon(null); }}
              className="px-4 py-1.5 rounded text-sm transition-all"
              style={{
                backgroundColor: tangHienTai === t ? VS.blue : "#252526",
                color: tangHienTai === t ? "#FFF" : VS.textDim,
                border: `1px solid ${tangHienTai === t ? VS.blue : VS.border}`,
              }}
            >
              Khu {khuTuTang[t]} — Tầng {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 280px" }}>
        {/* SƠ ĐỒ */}
        <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold" style={{ color: VS.text }}>
              Khu {khuHienTai} — {tangHienTai === 1 ? "Ô Tô Con" : tangHienTai === 2 ? "Xe Máy" : "Xe Tải / Xe Buýt"}
            </h3>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="rounded" style={{ width: 10, height: 10, backgroundColor: "#0D2A1E", border: `1px solid ${VS.success}` }} />
                <span style={{ color: VS.textDim }}>Có xe ({soCoXe})</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="rounded" style={{ width: 10, height: 10, backgroundColor: "#2A2200", border: `1px solid ${VS.warning}` }} />
                <span style={{ color: VS.textDim }}>Đặt chỗ ({soDatCho})</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="rounded" style={{ width: 10, height: 10, backgroundColor: "#1A2A3A", border: "1px solid #2A6A9A" }} />
                <span style={{ color: VS.textDim }}>Trống ({soTrong})</span>
              </div>
            </div>
          </div>

          {/* Đường lối vào */}
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center gap-2 px-4 py-1 rounded" style={{ backgroundColor: "#007ACC22", border: `1px dashed ${VS.blue}` }}>
              <span className="text-xs" style={{ color: VS.blueLight }}>↑ Cổng vào / ra ↑</span>
            </div>
          </div>

          {/* Lưới ô xe */}
          <div className="flex flex-col gap-3">
            {/* Dãy trái */}
            <div>
              <div className="text-xs mb-2" style={{ color: VS.textDim }}>Dãy 1</div>
              <div className="flex flex-wrap gap-2">
                {danhSachOHienTai.slice(0, 5).map((o) => (
                  <OXe key={o.id} o={o} onClick={setOChon} isChon={oChon?.id === o.id} />
                ))}
              </div>
            </div>
            {/* Đường giữa */}
            <div className="my-2" style={{ borderBottom: `2px dashed ${VS.border}`, position: "relative" }}>
              <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 text-xs px-2" style={{ backgroundColor: VS.card, color: VS.textDim }}>
                Lối đi
              </span>
            </div>
            {/* Dãy phải */}
            <div>
              <div className="text-xs mb-2" style={{ color: VS.textDim }}>Dãy 2</div>
              <div className="flex flex-wrap gap-2">
                {danhSachOHienTai.slice(5).map((o) => (
                  <OXe key={o.id} o={o} onClick={setOChon} isChon={oChon?.id === o.id} />
                ))}
              </div>
            </div>
          </div>

          {/* Thanh sức chứa */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs" style={{ color: VS.textDim }}>Sức chứa hiện tại</span>
              <span className="text-xs" style={{ color: VS.text }}>{soCoXe}/{tongO} ô ({Math.round((soCoXe / tongO) * 100)}%)</span>
            </div>
            <div className="rounded-full overflow-hidden" style={{ height: 8, backgroundColor: "#1E1E1E" }}>
              <div
                className="rounded-full h-full transition-all"
                style={{
                  width: `${(soCoXe / tongO) * 100}%`,
                  backgroundColor: soCoXe / tongO > 0.8 ? VS.error : soCoXe / tongO > 0.6 ? VS.warning : VS.success,
                }}
              />
            </div>
          </div>
        </div>

        {/* THÔNG TIN Ô */}
        <div className="space-y-3">
          <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            {oChon ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Info size={14} style={{ color: VS.blueLight }} />
                  <h3 className="text-sm font-semibold" style={{ color: VS.text }}>Chi Tiết Ô {oChon.soO}</h3>
                </div>
                <div
                  className="rounded p-3 text-center"
                  style={{
                    backgroundColor: oChon.trangThai === "co_xe" ? "#0D2A1E" : oChon.trangThai === "dat_cho" ? "#2A2200" : "#1A2A3A",
                    border: `1px solid ${oChon.trangThai === "co_xe" ? VS.success : oChon.trangThai === "dat_cho" ? VS.warning : "#2A6A9A"}`,
                  }}
                >
                  <div className="text-sm font-bold" style={{ color: oChon.trangThai === "co_xe" ? VS.success : oChon.trangThai === "dat_cho" ? VS.warning : VS.blueLight }}>
                    {oChon.trangThai === "co_xe" ? "🚗 Đang có xe" : oChon.trangThai === "dat_cho" ? "📌 Đã đặt chỗ" : "✅ Trống"}
                  </div>
                </div>
                {[
                  { nhan: "Số ô", gia_tri: oChon.soO },
                  { nhan: "Khu vực", gia_tri: `Khu ${oChon.khu} — Tầng ${oChon.tang}` },
                  { nhan: "Biển số xe", gia_tri: oChon.bienSo || "—" },
                  { nhan: "Loại xe", gia_tri: oChon.loaiXe || "—" },
                  { nhan: "Giờ vào", gia_tri: oChon.thoiGianVao || "—" },
                ].map(({ nhan, gia_tri }) => (
                  <div key={nhan} className="flex items-center justify-between py-1.5 border-b" style={{ borderColor: "#2A2A2A" }}>
                    <span className="text-xs" style={{ color: VS.textDim }}>{nhan}</span>
                    <span className="text-xs font-mono" style={{ color: VS.text }}>{gia_tri}</span>
                  </div>
                ))}
                {oChon.trangThai === "trong" && (
                  <button className="w-full py-2 rounded text-sm mt-2" style={{ backgroundColor: VS.blue, color: "#FFF" }}>
                    Gán xe vào ô này
                  </button>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Car size={36} style={{ color: VS.textDim, marginBottom: 12 }} />
                <p className="text-sm" style={{ color: VS.textDim }}>Chọn một ô để xem thông tin chi tiết</p>
              </div>
            )}
          </div>

          {/* Tóm tắt */}
          <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <h3 className="text-sm font-semibold mb-3" style={{ color: VS.text }}>Tóm Tắt Toàn Bãi</h3>
            <div className="space-y-2">
              {[1, 2, 3].map((t) => {
                const khu = khuTuTang[t];
                const sach = danhSach.filter((o) => o.khu === khu);
                const dung = sach.filter((o) => o.trangThai === "co_xe").length;
                const tong = sach.length;
                return (
                  <div key={t}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs" style={{ color: VS.textDim }}>
                        Khu {khu} ({t === 1 ? "Ô tô" : t === 2 ? "Xe máy" : "Xe tải"})
                      </span>
                      <span className="text-xs" style={{ color: VS.text }}>{dung}/{tong}</span>
                    </div>
                    <div className="rounded-full overflow-hidden" style={{ height: 4, backgroundColor: "#1E1E1E" }}>
                      <div
                        className="rounded-full h-full"
                        style={{
                          width: `${(dung / tong) * 100}%`,
                          backgroundColor: dung / tong > 0.8 ? VS.error : dung / tong > 0.6 ? VS.warning : VS.success,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
              <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: VS.border }}>
                <span className="text-xs font-semibold" style={{ color: VS.text }}>Tổng cộng</span>
                <span className="text-xs font-bold" style={{ color: VS.blueLight }}>
                  {danhSach.filter((o) => o.trangThai === "co_xe").length}/{danhSach.length} ô
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
