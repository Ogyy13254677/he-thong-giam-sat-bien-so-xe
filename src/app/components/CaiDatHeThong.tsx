import { useState } from "react";
import { Save, Camera, Cpu, Bell, Shield, Sliders } from "lucide-react";

const VS = {
  bg: "#1E1E1E", card: "#252526", border: "#3C3C3C",
  blue: "#007ACC", blueLight: "#4FC3F7", text: "#CCCCCC",
  textDim: "#858585", success: "#4EC9B0", warning: "#FFB74D",
  error: "#F44747",
};

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="relative rounded-full transition-all"
      style={{ width: 44, height: 24, backgroundColor: value ? VS.blue : "#3C3C3C", flexShrink: 0 }}
    >
      <div
        className="absolute top-1 rounded-full transition-all"
        style={{ width: 16, height: 16, backgroundColor: "#FFF", left: value ? 24 : 4 }}
      />
    </button>
  );
}

function InputField({ label, value, onChange, type = "text", placeholder = "" }: {
  label: string; value: string | number; onChange: (v: string) => void; type?: string; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded text-sm outline-none"
        style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}
      />
    </div>
  );
}

export function CaiDatHeThong() {
  const [tab, setTab] = useState<"camera" | "ai" | "thong_bao" | "bao_mat" | "chung">("camera");

  // Camera settings
  const [cameraUrl, setCameraUrl] = useState("http://192.168.1.100:8080/video");
  const [soCamera, setSoCamera] = useState("2");
  const [doPhanGiai, setDoPhanGiai] = useState("1280x720");
  const [fps, setFps] = useState("30");
  const [tuDongNhanDien, setTuDongNhanDien] = useState(true);
  const [luuHinh, setLuuHinh] = useState(true);

  // AI settings
  const [nguongChinhXac, setNguongChinhXac] = useState("85");
  const [moHinhSuDung, setMoHinhSuDung] = useState("CNN + SVM");
  const [kichThuocDauVao, setKichThuocDauVao] = useState("32x32");
  const [soLanNhanDien, setSoLanNhanDien] = useState("3");
  const [xacNhanThucong, setXacNhanThuCong] = useState(true);
  const [dungGPU, setDungGPU] = useState(false);

  // Thông báo
  const [thongBaoEmail, setThongBaoEmail] = useState(true);
  const [thongBaoBien, setThongBaoBien] = useState(true);
  const [email, setEmail] = useState("admin@vidu.com");
  const [nguongCanhBao, setNguongCanhBao] = useState("80");

  // Bảo mật
  const [matKhauCu, setMatKhauCu] = useState("");
  const [matKhauMoi, setMatKhauMoi] = useState("");
  const [xacNhan2YT, setXacNhan2YT] = useState(false);
  const [thoiGianPhienLviec, setThoiGianPhienLviec] = useState("60");

  // Chung
  const [tenHeThong, setTenHeThong] = useState("Hệ Thống Nhận Diện Biển Số Xe");
  const [tenBaiXe, setTenBaiXe] = useState("Bãi Giữ Xe Trường ĐHCN");
  const [donVi, setDonVi] = useState("VNĐ");
  const [muiGio, setMuiGio] = useState("Asia/Ho_Chi_Minh");

  const [daLuu, setDaLuu] = useState(false);

  const luuCaiDat = () => {
    setDaLuu(true);
    setTimeout(() => setDaLuu(false), 2000);
  };

  const tabs = [
    { key: "camera", label: "Camera", icon: Camera },
    { key: "ai", label: "Cấu Hình AI", icon: Cpu },
    { key: "thong_bao", label: "Thông Báo", icon: Bell },
    { key: "bao_mat", label: "Bảo Mật", icon: Shield },
    { key: "chung", label: "Chung", icon: Sliders },
  ];

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: VS.text }}>Cài Đặt Hệ Thống</h1>
          <p className="text-sm mt-1" style={{ color: VS.textDim }}>Cấu hình các thông số hoạt động của hệ thống</p>
        </div>
        <button
          onClick={luuCaiDat}
          className="flex items-center gap-2 px-4 py-2 rounded text-sm transition-all"
          style={{ backgroundColor: daLuu ? VS.success : VS.blue, color: "#FFF" }}
        >
          <Save size={14} />
          {daLuu ? "Đã Lưu!" : "Lưu Cài Đặt"}
        </button>
      </div>

      <div className="flex gap-4">
        {/* Menu tab dọc */}
        <div className="flex flex-col gap-1" style={{ width: 180, flexShrink: 0 }}>
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key as typeof tab)}
              className="flex items-center gap-2 px-3 py-2.5 rounded text-sm text-left transition-all"
              style={{
                backgroundColor: tab === key ? "#094771" : "transparent",
                color: tab === key ? VS.blueLight : VS.textDim,
                border: `1px solid ${tab === key ? VS.blue : "transparent"}`,
              }}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* Nội dung tab */}
        <div className="flex-1 rounded-lg p-5 space-y-5" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
          {tab === "camera" && (
            <>
              <h2 className="text-sm font-semibold" style={{ color: VS.text }}>Cài Đặt Camera</h2>
              <div className="grid grid-cols-2 gap-4">
                <InputField label="URL Camera / RTSP" value={cameraUrl} onChange={setCameraUrl} placeholder="rtsp://192.168.1.100/stream" />
                <InputField label="Số lượng camera" value={soCamera} onChange={setSoCamera} type="number" />
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>Độ phân giải</label>
                  <select value={doPhanGiai} onChange={(e) => setDoPhanGiai(e.target.value)} className="w-full px-3 py-2 rounded text-sm outline-none" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}>
                    <option>640x480</option><option>1280x720</option><option>1920x1080</option>
                  </select>
                </div>
                <InputField label="Tốc độ khung hình (FPS)" value={fps} onChange={setFps} type="number" />
              </div>
              <div className="space-y-3 pt-2" style={{ borderTop: `1px solid ${VS.border}` }}>
                {[
                  { label: "Tự động nhận diện khi phát hiện xe", sub: "Kích hoạt nhận diện tự động qua luồng camera", value: tuDongNhanDien, onChange: setTuDongNhanDien },
                  { label: "Lưu ảnh nhận diện vào máy chủ", sub: "Lưu toàn bộ ảnh cổng vào/ra để tra cứu", value: luuHinh, onChange: setLuuHinh },
                ].map(({ label, sub, value, onChange }) => (
                  <div key={label} className="flex items-center justify-between py-2">
                    <div>
                      <div className="text-sm" style={{ color: VS.text }}>{label}</div>
                      <div className="text-xs mt-0.5" style={{ color: VS.textDim }}>{sub}</div>
                    </div>
                    <Toggle value={value} onChange={onChange} />
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "ai" && (
            <>
              <h2 className="text-sm font-semibold" style={{ color: VS.text }}>Cấu Hình Mô Hình AI</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>Mô hình sử dụng</label>
                  <select value={moHinhSuDung} onChange={(e) => setMoHinhSuDung(e.target.value)} className="w-full px-3 py-2 rounded text-sm outline-none" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}>
                    <option>CNN + SVM</option><option>CNN (đơn thuần)</option><option>YOLOv8</option><option>Tesseract OCR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>Kích thước ảnh đầu vào</label>
                  <select value={kichThuocDauVao} onChange={(e) => setKichThuocDauVao(e.target.value)} className="w-full px-3 py-2 rounded text-sm outline-none" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}>
                    <option>28x28</option><option>32x32</option><option>64x64</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>Ngưỡng độ chính xác tối thiểu (%)</label>
                  <input type="range" min={50} max={99} value={nguongChinhXac} onChange={(e) => setNguongChinhXac(e.target.value)} className="w-full" />
                  <div className="flex justify-between text-xs mt-1" style={{ color: VS.textDim }}>
                    <span>50%</span><span style={{ color: VS.success }}>{nguongChinhXac}%</span><span>99%</span>
                  </div>
                </div>
                <InputField label="Số lần nhận diện để chốt kết quả" value={soLanNhanDien} onChange={setSoLanNhanDien} type="number" />
              </div>
              <div className="space-y-3 pt-2" style={{ borderTop: `1px solid ${VS.border}` }}>
                {[
                  { label: "Yêu cầu xác nhận thủ công khi độ chính xác thấp", sub: `Khi < ${nguongChinhXac}% cần nhân viên xác nhận`, value: xacNhanThucong, onChange: setXacNhanThuCong },
                  { label: "Sử dụng GPU để tăng tốc xử lý", sub: "Yêu cầu NVIDIA GPU + CUDA Toolkit", value: dungGPU, onChange: setDungGPU },
                ].map(({ label, sub, value, onChange }) => (
                  <div key={label} className="flex items-center justify-between py-2">
                    <div>
                      <div className="text-sm" style={{ color: VS.text }}>{label}</div>
                      <div className="text-xs mt-0.5" style={{ color: VS.textDim }}>{sub}</div>
                    </div>
                    <Toggle value={value} onChange={onChange} />
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "thong_bao" && (
            <>
              <h2 className="text-sm font-semibold" style={{ color: VS.text }}>Cài Đặt Thông Báo</h2>
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Địa chỉ Email nhận thông báo" value={email} onChange={setEmail} type="email" placeholder="admin@email.com" />
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>Ngưỡng cảnh báo đầy bãi (%)</label>
                  <input type="range" min={50} max={100} value={nguongCanhBao} onChange={(e) => setNguongCanhBao(e.target.value)} className="w-full" />
                  <div className="flex justify-between text-xs mt-1" style={{ color: VS.textDim }}>
                    <span>50%</span><span style={{ color: VS.warning }}>{nguongCanhBao}%</span><span>100%</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 pt-2" style={{ borderTop: `1px solid ${VS.border}` }}>
                {[
                  { label: "Gửi email báo cáo hàng ngày", sub: "Gửi tổng kết hoạt động vào 23:59 mỗi ngày", value: thongBaoEmail, onChange: setThongBaoEmail },
                  { label: "Cảnh báo biển số không nhận diện được", sub: "Thông báo khi có xe nhưng không đọc được biển", value: thongBaoBien, onChange: setThongBaoBien },
                ].map(({ label, sub, value, onChange }) => (
                  <div key={label} className="flex items-center justify-between py-2">
                    <div>
                      <div className="text-sm" style={{ color: VS.text }}>{label}</div>
                      <div className="text-xs mt-0.5" style={{ color: VS.textDim }}>{sub}</div>
                    </div>
                    <Toggle value={value} onChange={onChange} />
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "bao_mat" && (
            <>
              <h2 className="text-sm font-semibold" style={{ color: VS.text }}>Bảo Mật Tài Khoản</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>Mật khẩu hiện tại</label>
                  <input type="password" value={matKhauCu} onChange={(e) => setMatKhauCu(e.target.value)} placeholder="••••••••" className="w-full px-3 py-2 rounded text-sm outline-none" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }} />
                </div>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>Mật khẩu mới</label>
                  <input type="password" value={matKhauMoi} onChange={(e) => setMatKhauMoi(e.target.value)} placeholder="••••••••" className="w-full px-3 py-2 rounded text-sm outline-none" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }} />
                </div>
                <InputField label="Thời gian phiên làm việc (phút)" value={thoiGianPhienLviec} onChange={setThoiGianPhienLviec} type="number" />
              </div>
              <div className="space-y-3 pt-2" style={{ borderTop: `1px solid ${VS.border}` }}>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <div className="text-sm" style={{ color: VS.text }}>Xác thực 2 yếu tố (2FA)</div>
                    <div className="text-xs mt-0.5" style={{ color: VS.textDim }}>Tăng bảo mật với Google Authenticator</div>
                  </div>
                  <Toggle value={xacNhan2YT} onChange={setXacNhan2YT} />
                </div>
              </div>
            </>
          )}

          {tab === "chung" && (
            <>
              <h2 className="text-sm font-semibold" style={{ color: VS.text }}>Cài Đặt Chung</h2>
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Tên hệ thống" value={tenHeThong} onChange={setTenHeThong} />
                <InputField label="Tên bãi giữ xe" value={tenBaiXe} onChange={setTenBaiXe} />
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>Đơn vị tiền tệ</label>
                  <select value={donVi} onChange={(e) => setDonVi(e.target.value)} className="w-full px-3 py-2 rounded text-sm outline-none" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}>
                    <option>VNĐ</option><option>USD</option><option>EUR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: VS.textDim }}>Múi giờ</label>
                  <select value={muiGio} onChange={(e) => setMuiGio(e.target.value)} className="w-full px-3 py-2 rounded text-sm outline-none" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}`, color: VS.text }}>
                    <option value="Asia/Ho_Chi_Minh">Giờ VN (GMT+7)</option>
                    <option value="UTC">UTC (GMT+0)</option>
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-lg" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}` }}>
                <div className="text-xs font-semibold mb-2" style={{ color: VS.warning }}>Thông Tin Đề Tài Nghiên Cứu</div>
                <div className="space-y-1 text-xs" style={{ color: VS.textDim }}>
                  <div>Tên đề tài: <span style={{ color: VS.text }}>Hệ thống nhận diện biển số xe và các ứng dụng</span></div>
                  <div>Chuyên ngành: <span style={{ color: VS.text }}>Công nghệ Phần mềm</span></div>
                  <div>Công nghệ: <span style={{ color: VS.blueLight }}>Python + TensorFlow/Keras + OpenCV + CNN + SVM</span></div>
                  <div>Giao diện: <span style={{ color: VS.blueLight }}>HTML/CSS/JavaScript + PHP</span></div>
                  <div>Phiên bản hệ thống: <span style={{ color: VS.success }}>2.0.0</span></div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
