import { useState, useRef, useEffect } from "react";
import {
  Camera, Upload, Play, Square, RotateCcw, CheckCircle,
  AlertTriangle, XCircle, Zap, Info, Settings, Image
} from "lucide-react";

const VS = {
  bg: "#1E1E1E", card: "#252526", border: "#3C3C3C",
  blue: "#007ACC", blueLight: "#4FC3F7", text: "#CCCCCC",
  textDim: "#858585", success: "#4EC9B0", warning: "#FFB74D",
  error: "#F44747", purple: "#C792EA",
};

const bienSoMau = [
  { bienSo: "51A-123.45", loai: "Ô tô con", tinh: "TP. Hồ Chí Minh", doChinhXac: 97.5 },
  { bienSo: "29B-456.78", loai: "Xe máy", tinh: "Hà Nội", doChinhXac: 95.2 },
  { bienSo: "43K-789.01", loai: "Xe tải", tinh: "Bình Dương", doChinhXac: 88.7 },
  { bienSo: "77H-234.56", loai: "Ô tô con", tinh: "An Giang", doChinhXac: 99.1 },
  { bienSo: "60B-999.11", loai: "Xe máy", tinh: "Đồng Nai", doChinhXac: 93.4 },
];

export function NhanDienBienSo() {
  const [dangQuay, setDangQuay] = useState(false);
  const [ketQuaNhanDien, setKetQuaNhanDien] = useState<typeof bienSoMau[0] | null>(null);
  const [dangXuLy, setDangXuLy] = useState(false);
  const [bienSoThuCong, setBienSoThuCong] = useState("");
  const [lichSuLanNay, setLichSuLanNay] = useState<Array<typeof bienSoMau[0] & { thoiGian: string }>>([]);
  const [hinhDaiDien, setHinhDaiDien] = useState<string | null>(null);
  const [tabHienTai, setTabHienTai] = useState<"camera" | "upload" | "thu_cong">("camera");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  // Vẽ giả lập camera
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    const draw = () => {
      if (!dangQuay) {
        ctx.fillStyle = "#111111";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = "#3C3C3C";
        ctx.strokeRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#3C3C3C";
        ctx.font = "16px monospace";
        ctx.textAlign = "center";
        ctx.fillText("📷 Camera chưa khởi động", canvas.width / 2, canvas.height / 2 - 10);
        ctx.font = "12px monospace";
        ctx.fillText("Nhấn [Khởi Động Camera] để bắt đầu", canvas.width / 2, canvas.height / 2 + 20);
        return;
      }

      // Nền xanh tối giả lập video
      ctx.fillStyle = "#0a1520";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Lưới nền giả
      ctx.strokeStyle = "rgba(0, 122, 204, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 40) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
      }

      // Giả lập "đường" và "xe"
      const time = frame * 0.02;
      ctx.fillStyle = "#1a2a3a";
      ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);

      // Vạch kẻ đường chạy
      ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
      ctx.setLineDash([30, 20]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, canvas.height * 0.6);
      ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.stroke();
      ctx.setLineDash([]);

      // Giả lập xe (hình chữ nhật di chuyển)
      const xeY = ((time * 40) % (canvas.height + 100)) - 50;
      const xeX = canvas.width / 2 - 35;
      ctx.fillStyle = "#2a4a6a";
      ctx.fillRect(xeX, xeY, 70, 110);
      ctx.fillStyle = "#3a6a9a";
      ctx.fillRect(xeX + 5, xeY + 5, 60, 70);

      // "Đèn xe"
      ctx.fillStyle = "rgba(255, 255, 100, 0.8)";
      ctx.fillRect(xeX + 5, xeY + 90, 15, 8);
      ctx.fillRect(xeX + 50, xeY + 90, 15, 8);

      // Khung nhận diện giả
      if (dangXuLy || ketQuaNhanDien) {
        const pulse = Math.sin(time * 3) * 0.3 + 0.7;
        ctx.strokeStyle = ketQuaNhanDien ? "#4EC9B0" : `rgba(0, 122, 204, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.strokeRect(xeX - 10, xeY + 70, 90, 30);

        if (ketQuaNhanDien) {
          ctx.fillStyle = "rgba(78, 201, 176, 0.9)";
          ctx.fillRect(xeX - 10, xeY + 100, 90, 20);
          ctx.fillStyle = "#000";
          ctx.font = "bold 10px monospace";
          ctx.textAlign = "center";
          ctx.fillText(ketQuaNhanDien.bienSo, xeX + 35, xeY + 114);
        }
      }

      // Thanh quét
      const scanY = ((time * 60) % canvas.height);
      const grad = ctx.createLinearGradient(0, scanY - 10, 0, scanY + 10);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(0.5, "rgba(0, 122, 204, 0.4)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 10, canvas.width, 20);

      // Góc khung hình
      const cSize = 15;
      ctx.strokeStyle = "#007ACC";
      ctx.lineWidth = 3;
      const corners = [[10, 10], [canvas.width - 10, 10], [10, canvas.height - 10], [canvas.width - 10, canvas.height - 10]];
      corners.forEach(([cx, cy]) => {
        const dx = cx < canvas.width / 2 ? 1 : -1;
        const dy = cy < canvas.height / 2 ? 1 : -1;
        ctx.beginPath(); ctx.moveTo(cx, cy + dy * cSize); ctx.lineTo(cx, cy); ctx.lineTo(cx + dx * cSize, cy); ctx.stroke();
      });

      // Thông tin
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, 0, canvas.width, 22);
      ctx.fillStyle = "#4FC3F7";
      ctx.font = "11px monospace";
      ctx.textAlign = "left";
      ctx.fillText(`⬤ LIVE  FPS: 30  ${new Date().toLocaleTimeString("vi-VN")}`, 8, 15);

      frame++;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [dangQuay, dangXuLy, ketQuaNhanDien]);

  const khoiDongCamera = () => setDangQuay(true);
  const dungCamera = () => { setDangQuay(false); setKetQuaNhanDien(null); };

  const nhanDienTuDong = () => {
    if (!dangQuay) return;
    setDangXuLy(true);
    setKetQuaNhanDien(null);
    setTimeout(() => {
      const ketQua = bienSoMau[Math.floor(Math.random() * bienSoMau.length)];
      setKetQuaNhanDien(ketQua);
      setDangXuLy(false);
      setLichSuLanNay((prev) => [
        { ...ketQua, thoiGian: new Date().toLocaleTimeString("vi-VN") },
        ...prev.slice(0, 4),
      ]);
    }, 2000);
  };

  const nhanDienThuCong = () => {
    if (!bienSoThuCong.trim()) return;
    const ma = { bienSo: bienSoThuCong.toUpperCase(), loai: "Ô tô con", tinh: "Nhập thủ công", doChinhXac: 100 };
    setKetQuaNhanDien(ma);
    setLichSuLanNay((prev) => [
      { ...ma, thoiGian: new Date().toLocaleTimeString("vi-VN") },
      ...prev.slice(0, 4),
    ]);
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setHinhDaiDien(url);
    setDangXuLy(true);
    setKetQuaNhanDien(null);
    setTimeout(() => {
      const ketQua = bienSoMau[Math.floor(Math.random() * bienSoMau.length)];
      setKetQuaNhanDien(ketQua);
      setDangXuLy(false);
      setLichSuLanNay((prev) => [
        { ...ketQua, thoiGian: new Date().toLocaleTimeString("vi-VN") },
        ...prev.slice(0, 4),
      ]);
    }, 1500);
  };

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-xl font-bold" style={{ color: VS.text }}>Nhận Diện Biển Số Xe</h1>
        <p className="text-sm mt-1" style={{ color: VS.textDim }}>
          Sử dụng mô hình CNN + SVM + OpenCV để tự động phát hiện và trích xuất ký tự biển số
        </p>
      </div>

      {/* TAB */}
      <div className="flex gap-1 p-1 rounded-lg" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}`, width: "fit-content" }}>
        {[
          { key: "camera", label: "Camera Trực Tiếp", icon: Camera },
          { key: "upload", label: "Tải Ảnh Lên", icon: Upload },
          { key: "thu_cong", label: "Nhập Thủ Công", icon: Settings },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTabHienTai(key as typeof tabHienTai)}
            className="flex items-center gap-2 px-4 py-2 rounded text-sm transition-all"
            style={{
              backgroundColor: tabHienTai === key ? "#094771" : "transparent",
              color: tabHienTai === key ? VS.blueLight : VS.textDim,
            }}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 320px" }}>
        {/* VÙNG CAMERA / UPLOAD */}
        <div className="space-y-3">
          {tabHienTai === "camera" && (
            <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
              <canvas ref={canvasRef} width={640} height={360} style={{ display: "block", width: "100%", height: "auto" }} />
              <div className="p-3 flex items-center gap-2" style={{ borderTop: `1px solid ${VS.border}` }}>
                <button
                  onClick={khoiDongCamera}
                  disabled={dangQuay}
                  className="flex items-center gap-2 px-4 py-2 rounded text-sm transition-all"
                  style={{ backgroundColor: dangQuay ? "#3C3C3C" : "#007ACC", color: dangQuay ? VS.textDim : "#FFF" }}
                >
                  <Play size={14} /> Khởi Động Camera
                </button>
                <button
                  onClick={dungCamera}
                  disabled={!dangQuay}
                  className="flex items-center gap-2 px-4 py-2 rounded text-sm transition-all"
                  style={{ backgroundColor: !dangQuay ? "#3C3C3C" : "#F44747", color: !dangQuay ? VS.textDim : "#FFF" }}
                >
                  <Square size={14} /> Dừng Camera
                </button>
                <button
                  onClick={nhanDienTuDong}
                  disabled={!dangQuay || dangXuLy}
                  className="flex items-center gap-2 px-4 py-2 rounded text-sm transition-all ml-auto"
                  style={{ backgroundColor: !dangQuay || dangXuLy ? "#3C3C3C" : "#4EC9B0", color: !dangQuay || dangXuLy ? VS.textDim : "#000" }}
                >
                  <Zap size={14} /> {dangXuLy ? "Đang xử lý..." : "Nhận Diện Ngay"}
                </button>
              </div>
            </div>
          )}

          {tabHienTai === "upload" && (
            <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
              <label className="flex flex-col items-center justify-center cursor-pointer" style={{ minHeight: 300 }}>
                {hinhDaiDien ? (
                  <div className="relative w-full">
                    <img src={hinhDaiDien} alt="Ảnh tải lên" className="w-full object-cover" style={{ maxHeight: 300 }} />
                    {dangXuLy && (
                      <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
                        <div className="text-center">
                          <div className="animate-spin text-4xl mb-2">⚙️</div>
                          <div style={{ color: VS.blueLight }}>Đang xử lý ảnh...</div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center p-10">
                    <Image size={48} style={{ color: VS.textDim, margin: "0 auto 16px" }} />
                    <div style={{ color: VS.text }}>Kéo thả hoặc nhấp để chọn ảnh</div>
                    <div className="text-sm mt-2" style={{ color: VS.textDim }}>Hỗ trợ: JPG, PNG, BMP (tối đa 10MB)</div>
                  </div>
                )}
                <input type="file" accept="image/*" onChange={handleUploadFile} className="hidden" />
              </label>
              {hinhDaiDien && (
                <div className="p-3" style={{ borderTop: `1px solid ${VS.border}` }}>
                  <button
                    onClick={() => { setHinhDaiDien(null); setKetQuaNhanDien(null); }}
                    className="flex items-center gap-2 px-3 py-1.5 rounded text-sm"
                    style={{ backgroundColor: "#3C3C3C", color: VS.text }}
                  >
                    <RotateCcw size={12} /> Chọn ảnh khác
                  </button>
                </div>
              )}
            </div>
          )}

          {tabHienTai === "thu_cong" && (
            <div className="rounded-lg p-6" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
              <h3 className="text-sm font-semibold mb-4" style={{ color: VS.text }}>Nhập Biển Số Thủ Công</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs mb-2" style={{ color: VS.textDim }}>Biển số xe</label>
                  <input
                    type="text"
                    value={bienSoThuCong}
                    onChange={(e) => setBienSoThuCong(e.target.value)}
                    placeholder="Ví dụ: 51A-123.45"
                    className="w-full px-3 py-2 rounded text-sm font-mono"
                    style={{
                      backgroundColor: "#1E1E1E",
                      border: `1px solid ${VS.border}`,
                      color: VS.text,
                      outline: "none",
                    }}
                  />
                </div>
                <button
                  onClick={nhanDienThuCong}
                  className="flex items-center gap-2 px-4 py-2 rounded text-sm"
                  style={{ backgroundColor: VS.blue, color: "#FFF" }}
                >
                  <CheckCircle size={14} /> Xác Nhận Biển Số
                </button>
              </div>

              <div className="mt-6 p-4 rounded" style={{ backgroundColor: "#1E1E1E", border: `1px solid ${VS.border}` }}>
                <div className="flex items-center gap-2 mb-2">
                  <Info size={14} style={{ color: VS.blueLight }} />
                  <span className="text-xs" style={{ color: VS.blueLight }}>Định dạng biển số Việt Nam</span>
                </div>
                <div className="space-y-1 text-xs" style={{ color: VS.textDim }}>
                  <div>• Xe máy: <span style={{ color: VS.text }}>51B1-12345</span></div>
                  <div>• Ô tô: <span style={{ color: VS.text }}>51A-123.45</span></div>
                  <div>• Biển xanh: <span style={{ color: VS.text }}>80A-123.45</span></div>
                  <div>• Biển quân sự: <span style={{ color: VS.text }}>12 QS 12345</span></div>
                </div>
              </div>
            </div>
          )}

          {/* Lịch sử trong phiên */}
          {lichSuLanNay.length > 0 && (
            <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: VS.text }}>Nhận Diện Trong Phiên Này</h3>
              <div className="space-y-2">
                {lichSuLanNay.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 px-3 rounded" style={{ backgroundColor: "#1E1E1E" }}>
                    <div className="flex items-center gap-2">
                      <CheckCircle size={14} style={{ color: VS.success }} />
                      <span className="font-mono text-sm" style={{ color: VS.text }}>{item.bienSo}</span>
                      <span className="text-xs" style={{ color: VS.textDim }}>{item.loai}</span>
                    </div>
                    <span className="text-xs" style={{ color: VS.textDim }}>{item.thoiGian}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* PANEL KẾT QUẢ */}
        <div className="space-y-3">
          {/* Kết quả nhận diện */}
          <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <h3 className="text-sm font-semibold mb-3" style={{ color: VS.text }}>Kết Quả Nhận Diện</h3>

            {dangXuLy ? (
              <div className="flex flex-col items-center py-8">
                <div className="animate-spin mb-3" style={{ width: 40, height: 40, border: "3px solid #3C3C3C", borderTopColor: VS.blue, borderRadius: "50%" }} />
                <div className="text-sm" style={{ color: VS.blueLight }}>Đang phân tích...</div>
                <div className="text-xs mt-1" style={{ color: VS.textDim }}>CNN đang xử lý ảnh</div>
              </div>
            ) : ketQuaNhanDien ? (
              <div className="space-y-3">
                {/* Biển số lớn */}
                <div className="rounded-lg p-3 text-center" style={{ backgroundColor: "#FFF", border: "3px solid #000" }}>
                  <div className="text-xs mb-1" style={{ color: "#000" }}>ViỆT NAM</div>
                  <div className="font-bold" style={{ color: "#000", fontSize: 26, fontFamily: "monospace", letterSpacing: 2 }}>
                    {ketQuaNhanDien.bienSo}
                  </div>
                </div>

                {/* Thông tin chi tiết */}
                <div className="space-y-2">
                  {[
                    { nhan: "Độ chính xác", gia_tri: `${ketQuaNhanDien.doChinhXac}%`, mau: ketQuaNhanDien.doChinhXac >= 90 ? VS.success : ketQuaNhanDien.doChinhXac >= 70 ? VS.warning : VS.error },
                    { nhan: "Loại phương tiện", gia_tri: ketQuaNhanDien.loai, mau: VS.blueLight },
                    { nhan: "Tỉnh / Thành phố", gia_tri: ketQuaNhanDien.tinh, mau: VS.text },
                    { nhan: "Mô hình AI", gia_tri: "CNN + SVM", mau: VS.purple },
                  ].map(({ nhan, gia_tri, mau }) => (
                    <div key={nhan} className="flex items-center justify-between py-1.5 px-3 rounded" style={{ backgroundColor: "#1E1E1E" }}>
                      <span className="text-xs" style={{ color: VS.textDim }}>{nhan}</span>
                      <span className="text-xs font-medium" style={{ color: mau }}>{gia_tri}</span>
                    </div>
                  ))}
                </div>

                {/* Nút hành động */}
                <div className="flex gap-2 pt-1">
                  <button className="flex-1 py-2 rounded text-sm" style={{ backgroundColor: VS.blue, color: "#FFF" }}>
                    ✅ Xác Nhận Vào
                  </button>
                  <button className="flex-1 py-2 rounded text-sm" style={{ backgroundColor: "#3C3C3C", color: VS.text }}>
                    ❌ Bỏ Qua
                  </button>
                </div>

                {/* Cảnh báo nếu thấp */}
                {ketQuaNhanDien.doChinhXac < 80 && (
                  <div className="flex items-center gap-2 p-2 rounded" style={{ backgroundColor: "#3a2800", border: `1px solid ${VS.warning}` }}>
                    <AlertTriangle size={14} style={{ color: VS.warning }} />
                    <span className="text-xs" style={{ color: VS.warning }}>Độ chính xác thấp, cần kiểm tra lại</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center py-8 text-center">
                <Camera size={40} style={{ color: VS.textDim, marginBottom: 12 }} />
                <div className="text-sm" style={{ color: VS.textDim }}>Chưa có kết quả nhận diện</div>
                <div className="text-xs mt-1" style={{ color: "#555" }}>Khởi động camera và nhấn nhận diện</div>
              </div>
            )}
          </div>

          {/* Thông số kỹ thuật */}
          <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <h3 className="text-sm font-semibold mb-3" style={{ color: VS.text }}>Thông Số Kỹ Thuật</h3>
            <div className="space-y-2">
              {[
                { nhan: "Framework AI", gia_tri: "TensorFlow / Keras" },
                { nhan: "Xử lý ảnh", gia_tri: "OpenCV 4.x" },
                { nhan: "Mô hình nhận diện", gia_tri: "CNN (VGG-16)" },
                { nhan: "Phân loại ký tự", gia_tri: "SVM (Linear)" },
                { nhan: "Độ phân giải", gia_tri: "640 × 480 px" },
                { nhan: "Tốc độ xử lý", gia_tri: "~30 FPS" },
                { nhan: "Ngôn ngữ back-end", gia_tri: "Python 3.10+" },
                { nhan: "Giao diện web", gia_tri: "PHP + HTML/CSS/JS" },
              ].map(({ nhan, gia_tri }) => (
                <div key={nhan} className="flex items-center justify-between py-1 border-b" style={{ borderColor: "#2A2A2A" }}>
                  <span className="text-xs" style={{ color: VS.textDim }}>{nhan}</span>
                  <span className="text-xs" style={{ color: VS.blueLight }}>{gia_tri}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Trạng thái hệ thống */}
          <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <h3 className="text-sm font-semibold mb-3" style={{ color: VS.text }}>Trạng Thái Module</h3>
            <div className="space-y-2">
              {[
                { ten: "OpenCV Camera", hoat_dong: true },
                { ten: "CNN Model", hoat_dong: true },
                { ten: "SVM Classifier", hoat_dong: true },
                { ten: "Kết nối CSDL", hoat_dong: true },
                { ten: "Camera Cổng Vào", hoat_dong: dangQuay },
                { ten: "Camera Cổng Ra", hoat_dong: false },
              ].map(({ ten, hoat_dong }) => (
                <div key={ten} className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: VS.textDim }}>{ten}</span>
                  <div className="flex items-center gap-1">
                    <div className={`rounded-full ${hoat_dong ? "animate-pulse" : ""}`} style={{ width: 8, height: 8, backgroundColor: hoat_dong ? VS.success : VS.error }} />
                    <span className="text-xs" style={{ color: hoat_dong ? VS.success : VS.error }}>{hoat_dong ? "Hoạt động" : "Tắt"}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
