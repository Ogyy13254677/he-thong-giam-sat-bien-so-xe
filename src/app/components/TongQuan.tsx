import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import {
  Car, Camera, TrendingUp, AlertTriangle, ArrowRight,
  CheckCircle, Clock, XCircle, Zap, Activity
} from "lucide-react";
import { danhSachPhuongTien, duLieuTheoGio, duLieuTheoNgay, duLieuLoaiXe, lichSuNhanDien } from "../data/mockData";

const VS = {
  bg: "#1E1E1E",
  card: "#252526",
  border: "#3C3C3C",
  blue: "#007ACC",
  blueLight: "#4FC3F7",
  text: "#CCCCCC",
  textDim: "#858585",
  success: "#4EC9B0",
  warning: "#FFB74D",
  error: "#F44747",
  purple: "#C792EA",
};

function CardThongKe({ tieu_de, gia_tri, don_vi, icon: Icon, mau, tang }: {
  tieu_de: string; gia_tri: string | number; don_vi?: string; icon: React.ElementType; mau: string; tang?: string;
}) {
  return (
    <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
      <div className="flex items-start justify-between mb-3">
        <div className="text-sm" style={{ color: VS.textDim }}>{tieu_de}</div>
        <div className="flex items-center justify-center rounded-lg" style={{ width: 36, height: 36, backgroundColor: `${mau}22` }}>
          <Icon size={18} style={{ color: mau }} />
        </div>
      </div>
      <div className="flex items-end gap-1">
        <span className="text-3xl font-bold" style={{ color: VS.text }}>{gia_tri}</span>
        {don_vi && <span className="text-sm mb-1" style={{ color: VS.textDim }}>{don_vi}</span>}
      </div>
      {tang && (
        <div className="mt-2 text-xs" style={{ color: VS.success }}>
          ↑ {tang} so với hôm qua
        </div>
      )}
    </div>
  );
}

export function TongQuan() {
  const navigate = useNavigate();
  const [thoiGian, setThoiGian] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setThoiGian(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const dangTrongBai = danhSachPhuongTien.filter((x) => x.trangThai === "Đang trong bãi").length;
  const vaoHomNay = danhSachPhuongTien.filter((x) => x.thoiGianVao.startsWith("2026-03-20")).length;
  const raHomNay = danhSachPhuongTien.filter((x) => x.thoiGianRa?.startsWith("2026-03-20")).length;
  const tongNhanDien = lichSuNhanDien.length;
  const thanhCong = lichSuNhanDien.filter((x) => x.trangThai === "Thành công").length;
  const canXacNhan = lichSuNhanDien.filter((x) => x.trangThai === "Cần xác nhận").length;

  const doanhThuHomNay = danhSachPhuongTien
    .filter((x) => x.thoiGianRa?.startsWith("2026-03-20") && x.soTienPhi)
    .reduce((sum, x) => sum + (x.soTienPhi || 0), 0);

  const xeVaoGanDay = danhSachPhuongTien
    .filter((x) => x.trangThai === "Đang trong bãi")
    .slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      {/* TIÊU ĐỀ */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: VS.text }}>Tổng Quan Hệ Thống</h1>
          <p className="text-sm mt-1" style={{ color: VS.textDim }}>
            Hệ thống nhận diện biển số xe tự động — Cập nhật:{" "}
            <span style={{ color: VS.blueLight }}>
              {thoiGian.toLocaleTimeString("vi-VN")} {thoiGian.toLocaleDateString("vi-VN")}
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <Activity size={14} style={{ color: VS.success }} className="animate-pulse" />
          <span className="text-xs" style={{ color: VS.success }}>Hệ thống đang hoạt động</span>
        </div>
      </div>

      {/* THẺ THỐNG KÊ */}
      <div className="grid grid-cols-2 gap-4" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        <CardThongKe
          tieu_de="Xe đang trong bãi"
          gia_tri={dangTrongBai}
          don_vi="xe"
          icon={Car}
          mau={VS.blue}
          tang="+3 xe"
        />
        <CardThongKe
          tieu_de="Xe vào hôm nay"
          gia_tri={vaoHomNay}
          don_vi="lượt"
          icon={TrendingUp}
          mau={VS.success}
          tang="+8 lượt"
        />
        <CardThongKe
          tieu_de="Tổng nhận diện"
          gia_tri={tongNhanDien}
          don_vi="lần"
          icon={Camera}
          mau={VS.purple}
        />
        <CardThongKe
          tieu_de="Doanh thu hôm nay"
          gia_tri={doanhThuHomNay.toLocaleString("vi-VN")}
          don_vi="₫"
          icon={Zap}
          mau={VS.warning}
          tang="+12%"
        />
      </div>

      {/* BIỂU ĐỒ */}
      <div className="grid grid-cols-3 gap-4">
        {/* Biểu đồ xe vào/ra theo giờ */}
        <div className="col-span-2 rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold" style={{ color: VS.text }}>Lưu Lượng Xe Theo Giờ (Hôm Nay)</h3>
            <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: "#094771", color: VS.blueLight }}>
              20/03/2026
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={duLieuTheoGio}>
              <defs>
                <linearGradient id="colorVao" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#007ACC" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#007ACC" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorRa" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4EC9B0" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#4EC9B0" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#3C3C3C" />
              <XAxis dataKey="gio" tick={{ fill: VS.textDim, fontSize: 11 }} />
              <YAxis tick={{ fill: VS.textDim, fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: "#252526", border: "1px solid #3C3C3C", color: VS.text }} />
              <Legend wrapperStyle={{ color: VS.textDim, fontSize: 12 }} />
              <Area type="monotone" dataKey="vao" name="Xe vào" stroke="#007ACC" fill="url(#colorVao)" strokeWidth={2} />
              <Area type="monotone" dataKey="ra" name="Xe ra" stroke="#4EC9B0" fill="url(#colorRa)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Biểu đồ tròn loại xe */}
        <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: VS.text }}>Phân Loại Phương Tiện</h3>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={duLieuLoaiXe}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                dataKey="soLuong"
                nameKey="ten"
              >
                {duLieuLoaiXe.map((entry, index) => (
                  <Cell key={index} fill={entry.mau} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#252526", border: "1px solid #3C3C3C", color: VS.text }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {duLieuLoaiXe.map((item) => (
              <div key={item.ten} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="rounded-full" style={{ width: 8, height: 8, backgroundColor: item.mau }} />
                  <span style={{ color: VS.textDim }}>{item.ten}</span>
                </div>
                <span style={{ color: VS.text }}>{item.soLuong}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BIỂU ĐỒ DOANH THU TUẦN */}
      <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: VS.text }}>Doanh Thu & Lượng Xe 7 Ngày Qua</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={duLieuTheoNgay}>
            <CartesianGrid strokeDasharray="3 3" stroke="#3C3C3C" />
            <XAxis dataKey="ngay" tick={{ fill: VS.textDim, fontSize: 11 }} />
            <YAxis yAxisId="left" tick={{ fill: VS.textDim, fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fill: VS.textDim, fontSize: 11 }} />
            <Tooltip contentStyle={{ backgroundColor: "#252526", border: "1px solid #3C3C3C", color: VS.text }} formatter={(val: number, name: string) => [name === "Doanh thu" ? `${val.toLocaleString("vi-VN")} ₫` : val, name]} />
            <Legend wrapperStyle={{ color: VS.textDim, fontSize: 12 }} />
            <Bar yAxisId="left" dataKey="doanhThu" name="Doanh thu" fill="#007ACC" radius={[3, 3, 0, 0]} />
            <Bar yAxisId="right" dataKey="soXe" name="Số xe" fill="#4EC9B0" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* BẢNG + TRẠNG THÁI */}
      <div className="grid grid-cols-2 gap-4">
        {/* Xe vào gần đây */}
        <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold" style={{ color: VS.text }}>Xe Đang Trong Bãi</h3>
            <button
              onClick={() => navigate("/phuong-tien")}
              className="flex items-center gap-1 text-xs transition-colors"
              style={{ color: VS.blueLight }}
            >
              Xem tất cả <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-2">
            {xeVaoGanDay.map((xe) => (
              <div key={xe.id} className="flex items-center justify-between py-2 px-3 rounded" style={{ backgroundColor: "#1E1E1E" }}>
                <div className="flex items-center gap-2">
                  <Car size={14} style={{ color: VS.blueLight }} />
                  <div>
                    <div className="text-sm font-mono" style={{ color: VS.text }}>{xe.bienSo}</div>
                    <div className="text-xs" style={{ color: VS.textDim }}>{xe.loaiXe} • {xe.viTriO}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs" style={{ color: VS.textDim }}>{xe.thoiGianVao.split(" ")[1]}</div>
                  <div className="text-xs px-1 py-0.5 rounded" style={{ backgroundColor: "#094771", color: VS.blueLight }}>
                    {xe.mauXe}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tình trạng nhận diện */}
        <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          <h3 className="text-sm font-semibold mb-3" style={{ color: VS.text }}>Tình Trạng Nhận Diện Hôm Nay</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded" style={{ backgroundColor: "#1E1E1E" }}>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} style={{ color: VS.success }} />
                <span className="text-sm" style={{ color: VS.text }}>Nhận diện thành công</span>
              </div>
              <span className="text-sm font-bold" style={{ color: VS.success }}>{thanhCong} lần</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded" style={{ backgroundColor: "#1E1E1E" }}>
              <div className="flex items-center gap-2">
                <AlertTriangle size={16} style={{ color: VS.warning }} />
                <span className="text-sm" style={{ color: VS.text }}>Cần xác nhận thủ công</span>
              </div>
              <span className="text-sm font-bold" style={{ color: VS.warning }}>{canXacNhan} lần</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded" style={{ backgroundColor: "#1E1E1E" }}>
              <div className="flex items-center gap-2">
                <XCircle size={16} style={{ color: VS.error }} />
                <span className="text-sm" style={{ color: VS.text }}>Nhận diện thất bại</span>
              </div>
              <span className="text-sm font-bold" style={{ color: VS.error }}>
                {lichSuNhanDien.filter((x) => x.trangThai === "Thất bại").length} lần
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded" style={{ backgroundColor: "#1E1E1E" }}>
              <div className="flex items-center gap-2">
                <Clock size={16} style={{ color: VS.blueLight }} />
                <span className="text-sm" style={{ color: VS.text }}>Độ chính xác trung bình</span>
              </div>
              <span className="text-sm font-bold" style={{ color: VS.blueLight }}>
                {(lichSuNhanDien.filter((x) => x.doChinhXac > 0).reduce((s, x) => s + x.doChinhXac, 0) / lichSuNhanDien.filter((x) => x.doChinhXac > 0).length).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
