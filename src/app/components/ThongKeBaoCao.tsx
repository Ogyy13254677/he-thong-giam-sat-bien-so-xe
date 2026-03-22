import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area
} from "recharts";
import { Download, TrendingUp, TrendingDown } from "lucide-react";
import { duLieuTheoGio, duLieuTheoNgay, duLieuLoaiXe, bangGiaPhi } from "../data/mockData";

const VS = {
  bg: "#1E1E1E", card: "#252526", border: "#3C3C3C",
  blue: "#007ACC", blueLight: "#4FC3F7", text: "#CCCCCC",
  textDim: "#858585", success: "#4EC9B0", warning: "#FFB74D",
  error: "#F44747", purple: "#C792EA",
};

const duLieuTheoThang = [
  { thang: "T10/25", doanhThu: 28500000, soXe: 1850 },
  { thang: "T11/25", doanhThu: 31200000, soXe: 2100 },
  { thang: "T12/25", doanhThu: 38900000, soXe: 2650 },
  { thang: "T1/26", doanhThu: 29800000, soXe: 1980 },
  { thang: "T2/26", doanhThu: 27400000, soXe: 1820 },
  { thang: "T3/26", doanhThu: 35100000, soXe: 2380 },
];

const doChinhXacTheoNgay = [
  { ngay: "T2", chinhXac: 94.2 },
  { ngay: "T3", chinhXac: 96.8 },
  { ngay: "T4", chinhXac: 93.5 },
  { ngay: "T5", chinhXac: 97.1 },
  { ngay: "T6", chinhXac: 95.6 },
  { ngay: "T7", chinhXac: 94.9 },
  { ngay: "CN", chinhXac: 96.3 },
];

export function ThongKeBaoCao() {
  const tongDoanhThu = duLieuTheoThang.reduce((s, x) => s + x.doanhThu, 0);
  const tongSoXe = duLieuTheoThang.reduce((s, x) => s + x.soXe, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: VS.text }}>Thống Kê & Báo Cáo</h1>
          <p className="text-sm mt-1" style={{ color: VS.textDim }}>
            Phân tích dữ liệu hoạt động của hệ thống bãi giữ xe
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded text-sm" style={{ backgroundColor: VS.blue, color: "#FFF" }}>
          <Download size={14} /> Xuất Báo Cáo PDF
        </button>
      </div>

      {/* THẺ TỔNG KẾT */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { nhan: "Tổng doanh thu (6 tháng)", gia_tri: `${(tongDoanhThu / 1000000).toFixed(1)}M ₫`, icon: TrendingUp, mau: VS.success },
          { nhan: "Tổng lượt xe (6 tháng)", gia_tri: tongSoXe.toLocaleString("vi-VN"), icon: TrendingUp, mau: VS.blueLight },
          { nhan: "Doanh thu trung bình/tháng", gia_tri: `${((tongDoanhThu / 6) / 1000000).toFixed(1)}M ₫`, icon: TrendingDown, mau: VS.warning },
          { nhan: "Độ chính xác AI trung bình", gia_tri: "95.8%", icon: TrendingUp, mau: VS.purple },
        ].map(({ nhan, gia_tri, icon: Icon, mau }) => (
          <div key={nhan} className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <div className="flex items-center gap-2 mb-2">
              <Icon size={14} style={{ color: mau }} />
              <span className="text-xs" style={{ color: VS.textDim }}>{nhan}</span>
            </div>
            <div className="text-xl font-bold" style={{ color: mau }}>{gia_tri}</div>
          </div>
        ))}
      </div>

      {/* BIỂU ĐỒ DOANH THU THEO THÁNG */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: VS.text }}>Doanh Thu Theo Tháng (₫)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={duLieuTheoThang}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3C3C3C" />
              <XAxis dataKey="thang" tick={{ fill: VS.textDim, fontSize: 11 }} />
              <YAxis tick={{ fill: VS.textDim, fontSize: 11 }} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
              <Tooltip contentStyle={{ backgroundColor: "#252526", border: `1px solid ${VS.border}`, color: VS.text }} formatter={(val: number) => [`${val.toLocaleString("vi-VN")} ₫`, "Doanh thu"]} />
              <Bar dataKey="doanhThu" name="Doanh thu" fill="#007ACC" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: VS.text }}>Lượt Xe Theo Tháng</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={duLieuTheoThang}>
              <defs>
                <linearGradient id="colorXe" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4EC9B0" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#4EC9B0" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#3C3C3C" />
              <XAxis dataKey="thang" tick={{ fill: VS.textDim, fontSize: 11 }} />
              <YAxis tick={{ fill: VS.textDim, fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: "#252526", border: `1px solid ${VS.border}`, color: VS.text }} />
              <Area type="monotone" dataKey="soXe" name="Số xe" stroke="#4EC9B0" fill="url(#colorXe)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* BIỂU ĐỒ LOẠI XE + ĐỘ CHÍNH XÁC */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: VS.text }}>Cơ Cấu Loại Xe</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={duLieuLoaiXe} cx="50%" cy="50%" outerRadius={60} dataKey="soLuong" nameKey="ten">
                {duLieuLoaiXe.map((entry, index) => (
                  <Cell key={index} fill={entry.mau} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#252526", border: `1px solid ${VS.border}`, color: VS.text }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {duLieuLoaiXe.map((item) => (
              <div key={item.ten} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="rounded-full" style={{ width: 8, height: 8, backgroundColor: item.mau }} />
                  <span style={{ color: VS.textDim }}>{item.ten}</span>
                </div>
                <span style={{ color: VS.text }}>{item.soLuong} ({Math.round(item.soLuong / duLieuLoaiXe.reduce((s, x) => s + x.soLuong, 0) * 100)}%)</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-2 rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: VS.text }}>Độ Chính Xác Nhận Diện Theo Ngày (%)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={doChinhXacTheoNgay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3C3C3C" />
              <XAxis dataKey="ngay" tick={{ fill: VS.textDim, fontSize: 11 }} />
              <YAxis domain={[85, 100]} tick={{ fill: VS.textDim, fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: "#252526", border: `1px solid ${VS.border}`, color: VS.text }} formatter={(val: number) => [`${val}%`, "Độ chính xác"]} />
              <Line type="monotone" dataKey="chinhXac" name="Độ chính xác" stroke="#C792EA" strokeWidth={2} dot={{ fill: "#C792EA", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* BẢNG GIÁ PHÍ */}
      <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
        <div className="px-4 py-3" style={{ borderBottom: `1px solid ${VS.border}`, backgroundColor: "#2A2D2E" }}>
          <h3 className="text-sm font-semibold" style={{ color: VS.text }}>Bảng Giá Phí Gửi Xe Hiện Hành</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: "#2A2D2E", borderBottom: `1px solid ${VS.border}` }}>
              {["Loại Phương Tiện", "Giá Theo Giờ", "Giá Cả Ngày", "Giá Ban Đêm", "Tháng"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: VS.textDim }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bangGiaPhi.map((row, idx) => (
              <tr key={row.loai} style={{ borderBottom: `1px solid #2A2A2A`, backgroundColor: idx % 2 === 0 ? "transparent" : "#222222" }}>
                <td className="px-4 py-3 font-medium" style={{ color: VS.text }}>{row.loai}</td>
                <td className="px-4 py-3" style={{ color: VS.blueLight }}>{row.giaTungGio.toLocaleString("vi-VN")} ₫</td>
                <td className="px-4 py-3" style={{ color: VS.success }}>{row.giaNgay.toLocaleString("vi-VN")} ₫</td>
                <td className="px-4 py-3" style={{ color: VS.warning }}>{row.giaDem.toLocaleString("vi-VN")} ₫</td>
                <td className="px-4 py-3" style={{ color: VS.purple }}>{row.giaThangs.toLocaleString("vi-VN")} ₫</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BIỂU ĐỒ THEO GIỜ */}
      <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: VS.text }}>Lưu Lượng Xe Vào / Ra Theo Giờ Hôm Nay</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={duLieuTheoGio}>
            <CartesianGrid strokeDasharray="3 3" stroke="#3C3C3C" />
            <XAxis dataKey="gio" tick={{ fill: VS.textDim, fontSize: 11 }} />
            <YAxis tick={{ fill: VS.textDim, fontSize: 11 }} />
            <Tooltip contentStyle={{ backgroundColor: "#252526", border: `1px solid ${VS.border}`, color: VS.text }} />
            <Legend wrapperStyle={{ color: VS.textDim, fontSize: 12 }} />
            <Bar dataKey="vao" name="Xe vào" fill="#007ACC" radius={[3, 3, 0, 0]} />
            <Bar dataKey="ra" name="Xe ra" fill="#4EC9B0" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
