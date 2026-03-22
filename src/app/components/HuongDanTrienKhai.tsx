import { useState } from "react";
import { CheckCircle, Circle, ChevronDown, ChevronRight, Copy, Check, Terminal, Folder, Globe, Cpu, Database } from "lucide-react";

const VS = {
  bg: "#1E1E1E", card: "#252526", border: "#3C3C3C",
  blue: "#007ACC", blueLight: "#4FC3F7", text: "#CCCCCC",
  textDim: "#858585", success: "#4EC9B0", warning: "#FFB74D",
  error: "#F44747", purple: "#C792EA",
};

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };
  return (
    <button onClick={copy} className="flex items-center gap-1 text-xs px-2 py-1 rounded" style={{ backgroundColor: "#3C3C3C", color: VS.textDim }}>
      {copied ? <Check size={11} style={{ color: VS.success }} /> : <Copy size={11} />}
      {copied ? "Đã sao chép" : "Sao chép"}
    </button>
  );
}

function CodeCmd({ code }: { code: string }) {
  return (
    <div className="relative group">
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <CopyButton code={code} />
      </div>
      <pre className="p-4 rounded text-xs overflow-x-auto" style={{ backgroundColor: "#0D0D0D", color: "#4EC9B0", border: `1px solid ${VS.border}`, fontFamily: "'Consolas','Courier New',monospace" }}>
        <span style={{ color: VS.textDim }}>$ </span>{code}
      </pre>
    </div>
  );
}

function BuocTrienKhai({ so, tieu_de, mo_ta, hoan_thanh, icon: Icon, children }: {
  so: number; tieu_de: string; mo_ta: string; hoan_thanh?: boolean; icon: React.ElementType; children?: React.ReactNode;
}) {
  const [mo, setMo] = useState(so === 1);
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: `1px solid ${mo ? VS.blue : VS.border}`, transition: "border-color 0.2s" }}>
      <button
        onClick={() => setMo(!mo)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
        style={{ backgroundColor: mo ? "#0A1929" : VS.card }}
      >
        <div className="flex items-center justify-center rounded-full flex-shrink-0" style={{ width: 32, height: 32, backgroundColor: hoan_thanh ? VS.success + "33" : "#094771" }}>
          <Icon size={15} style={{ color: hoan_thanh ? VS.success : VS.blueLight }} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "#094771", color: VS.blueLight }}>Bước {so}</span>
            <span className="text-sm font-semibold" style={{ color: VS.text }}>{tieu_de}</span>
          </div>
          <div className="text-xs mt-0.5" style={{ color: VS.textDim }}>{mo_ta}</div>
        </div>
        {mo ? <ChevronDown size={16} style={{ color: VS.textDim }} /> : <ChevronRight size={16} style={{ color: VS.textDim }} />}
      </button>
      {mo && (
        <div className="px-4 pb-4 space-y-3" style={{ backgroundColor: "#0A1929" }}>
          {children}
        </div>
      )}
    </div>
  );
}

const cauTrucThuMuc = `nhan-dien-bien-so/
├── 📁 backend/                    ← Python AI Server
│   ├── 📁 models/                 ← Mô hình AI đã train
│   │   ├── cnn_model.h5           ← Mô hình CNN (Keras)
│   │   ├── svm_classifier.pkl     ← Mô hình SVM (scikit-learn)
│   │   └── label_encoder.pkl      ← Bộ mã hóa nhãn
│   ├── 📁 utils/
│   │   ├── plate_detector.py      ← Phát hiện biển số (OpenCV)
│   │   ├── char_segmenter.py      ← Phân đoạn ký tự
│   │   └── recognizer.py          ← Nhận diện ký tự (CNN+SVM)
│   ├── app.py                     ← Flask API Server
│   ├── train_cnn.py               ← Script huấn luyện CNN
│   ├── train_svm.py               ← Script huấn luyện SVM
│   └── requirements.txt           ← Thư viện Python
│
├── 📁 frontend/                   ← Giao diện Web (PHP)
│   ├── 📁 api/                    ← PHP REST API
│   │   ├── nhan_dien.php          ← Xử lý nhận diện
│   │   ├── phuong_tien.php        ← CRUD phương tiện
│   │   └── thong_ke.php           ← Thống kê báo cáo
│   ├── 📁 assets/
│   │   ├── css/style.css
│   │   └── js/main.js
│   ├── index.php                  ← Tổng quan
│   ├── nhan-dien.php              ← Trang nhận diện
│   └── config/database.php        ← Cấu hình CSDL
│
├── 📁 database/
│   └── schema.sql                 ← Script tạo database
└── README.md`;

export function HuongDanTrienKhai() {
  const [buocHoanThanh, setBuocHoanThanh] = useState<number[]>([]);

  const danhDauHoanThanh = (so: number) => {
    setBuocHoanThanh((prev) =>
      prev.includes(so) ? prev.filter((x) => x !== so) : [...prev, so]
    );
  };

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-xl font-bold" style={{ color: VS.text }}>Hướng Dẫn Triển Khai</h1>
        <p className="text-sm mt-1" style={{ color: VS.textDim }}>
          Hướng dẫn chi tiết từng bước cài đặt và chạy hệ thống trên máy tính
        </p>
      </div>

      {/* TỔNG QUAN CÔNG NGHỆ */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { ten: "Python 3.10+", mo_ta: "Ngôn ngữ AI", mau: VS.warning, icon: "🐍" },
          { ten: "TensorFlow / Keras", mo_ta: "Deep Learning", mau: VS.error, icon: "🧠" },
          { ten: "OpenCV 4.x", mo_ta: "Xử lý ảnh", mau: VS.success, icon: "👁️" },
          { ten: "MySQL 8.0+", mo_ta: "Cơ sở dữ liệu", mau: VS.blueLight, icon: "💾" },
          { ten: "Flask / FastAPI", mo_ta: "Python API Server", mau: VS.purple, icon: "⚡" },
          { ten: "PHP 8.1+", mo_ta: "Giao diện web", mau: VS.blue, icon: "🌐" },
          { ten: "XAMPP / WAMP", mo_ta: "Môi trường local", mau: VS.warning, icon: "🖥️" },
          { ten: "scikit-learn", mo_ta: "Machine Learning", mau: VS.success, icon: "📊" },
        ].map(({ ten, mo_ta, mau, icon }) => (
          <div key={ten} className="rounded-lg p-3 flex items-center gap-3" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
            <span style={{ fontSize: 24 }}>{icon}</span>
            <div>
              <div className="text-xs font-semibold" style={{ color: mau }}>{ten}</div>
              <div className="text-xs" style={{ color: VS.textDim }}>{mo_ta}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CẤU TRÚC THƯ MỤC */}
      <div className="rounded-lg overflow-hidden" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
        <div className="px-4 py-3 flex items-center gap-2" style={{ borderBottom: `1px solid ${VS.border}`, backgroundColor: "#2A2D2E" }}>
          <Folder size={14} style={{ color: VS.warning }} />
          <span className="text-sm font-semibold" style={{ color: VS.text }}>Cấu Trúc Thư Mục Dự Án</span>
        </div>
        <pre className="p-4 text-xs overflow-x-auto" style={{ color: VS.text, fontFamily: "'Consolas','Courier New',monospace", backgroundColor: "#0D0D0D" }}>
          {cauTrucThuMuc}
        </pre>
      </div>

      {/* CÁC BƯỚC TRIỂN KHAI */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold" style={{ color: VS.text }}>Các Bước Triển Khai Chi Tiết</h2>
          <div className="text-xs px-2 py-1 rounded" style={{ backgroundColor: "#094771", color: VS.blueLight }}>
            {buocHoanThanh.length}/8 bước hoàn thành
          </div>
        </div>

        <BuocTrienKhai so={1} tieu_de="Cài Đặt Môi Trường Python" mo_ta="Cài Python, pip và các thư viện cần thiết" hoan_thanh={buocHoanThanh.includes(1)} icon={Cpu}>
          <div className="space-y-2">
            <p className="text-xs" style={{ color: VS.textDim }}>Tải Python 3.10+ từ python.org và cài đặt. Đảm bảo chọn "Add Python to PATH".</p>
            <p className="text-xs font-semibold" style={{ color: VS.text }}>Cài thư viện Python:</p>
            <CodeCmd code="pip install tensorflow keras opencv-python scikit-learn flask flask-cors Pillow numpy pandas" />
            <p className="text-xs" style={{ color: VS.textDim }}>Hoặc dùng file requirements.txt:</p>
            <CodeCmd code="pip install -r backend/requirements.txt" />
            <p className="text-xs" style={{ color: VS.textDim }}>Kiểm tra cài đặt:</p>
            <CodeCmd code="python -c &quot;import tensorflow as tf; print(tf.__version__)&quot;" />
            <button onClick={() => danhDauHoanThanh(1)} className="text-xs px-3 py-1 rounded flex items-center gap-1" style={{ backgroundColor: buocHoanThanh.includes(1) ? VS.success + "33" : "#094771", color: buocHoanThanh.includes(1) ? VS.success : VS.blueLight }}>
              {buocHoanThanh.includes(1) ? <CheckCircle size={11} /> : <Circle size={11} />} {buocHoanThanh.includes(1) ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
            </button>
          </div>
        </BuocTrienKhai>

        <BuocTrienKhai so={2} tieu_de="Cài Đặt XAMPP & MySQL" mo_ta="Môi trường web server PHP và cơ sở dữ liệu" hoan_thanh={buocHoanThanh.includes(2)} icon={Database}>
          <div className="space-y-2">
            <p className="text-xs" style={{ color: VS.textDim }}>1. Tải XAMPP từ <span style={{ color: VS.blueLight }}>apachefriends.org</span> và cài đặt.</p>
            <p className="text-xs" style={{ color: VS.textDim }}>2. Khởi động Apache và MySQL trong XAMPP Control Panel.</p>
            <p className="text-xs" style={{ color: VS.textDim }}>3. Truy cập <span style={{ color: VS.blueLight }}>http://localhost/phpmyadmin</span></p>
            <p className="text-xs" style={{ color: VS.textDim }}>4. Tạo database mới tên: <code style={{ color: VS.warning }}>nhan_dien_bien_so</code></p>
            <p className="text-xs" style={{ color: VS.textDim }}>5. Import file SQL từ thư mục database/:</p>
            <CodeCmd code="mysql -u root -p nhan_dien_bien_so < database/schema.sql" />
            <p className="text-xs" style={{ color: VS.textDim }}>6. Cấu hình file <code style={{ color: VS.warning }}>frontend/config/database.php</code>:</p>
            <pre className="p-3 rounded text-xs" style={{ backgroundColor: "#0D0D0D", color: VS.text, fontFamily: "'Consolas',monospace" }}>{`<?php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'nhan_dien_bien_so');
$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
$conn->set_charset("utf8mb4");
?>`}</pre>
            <button onClick={() => danhDauHoanThanh(2)} className="text-xs px-3 py-1 rounded flex items-center gap-1" style={{ backgroundColor: buocHoanThanh.includes(2) ? VS.success + "33" : "#094771", color: buocHoanThanh.includes(2) ? VS.success : VS.blueLight }}>
              {buocHoanThanh.includes(2) ? <CheckCircle size={11} /> : <Circle size={11} />} {buocHoanThanh.includes(2) ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
            </button>
          </div>
        </BuocTrienKhai>

        <BuocTrienKhai so={3} tieu_de="Chuẩn Bị Dữ Liệu Huấn Luyện" mo_ta="Thu thập và xử lý ảnh biển số xe" hoan_thanh={buocHoanThanh.includes(3)} icon={Cpu}>
          <div className="space-y-2">
            <p className="text-xs" style={{ color: VS.textDim }}>Cần thu thập ít nhất 1000–5000 ảnh biển số xe Việt Nam, bao gồm:</p>
            <div className="grid grid-cols-2 gap-2">
              {["Biển số xe máy (1 dòng)", "Biển số ô tô (1-2 dòng)", "Điều kiện ánh sáng khác nhau", "Góc chụp khác nhau", "Biển cũ và mới", "Ngày và đêm"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs" style={{ color: VS.text }}>
                  <CheckCircle size={11} style={{ color: VS.success, flexShrink: 0 }} />
                  {item}
                </div>
              ))}
            </div>
            <p className="text-xs" style={{ color: VS.textDim }}>Cấu trúc thư mục dataset:</p>
            <pre className="p-3 rounded text-xs" style={{ backgroundColor: "#0D0D0D", color: VS.text, fontFamily: "'Consolas',monospace" }}>{`dataset/
├── plates/          ← Ảnh biển số gốc
├── chars/           ← Ảnh từng ký tự (đã phân đoạn)
│   ├── 0/ ← 50-100 ảnh số 0
│   ├── 1/ ← 50-100 ảnh số 1
│   ├── ... (0-9)
│   └── Z/ ← 50-100 ảnh chữ Z
└── annotations.csv  ← Nhãn dữ liệu`}</pre>
            <button onClick={() => danhDauHoanThanh(3)} className="text-xs px-3 py-1 rounded flex items-center gap-1" style={{ backgroundColor: buocHoanThanh.includes(3) ? VS.success + "33" : "#094771", color: buocHoanThanh.includes(3) ? VS.success : VS.blueLight }}>
              {buocHoanThanh.includes(3) ? <CheckCircle size={11} /> : <Circle size={11} />} {buocHoanThanh.includes(3) ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
            </button>
          </div>
        </BuocTrienKhai>

        <BuocTrienKhai so={4} tieu_de="Huấn Luyện Mô Hình CNN" mo_ta="Train mô hình CNN với TensorFlow/Keras" hoan_thanh={buocHoanThanh.includes(4)} icon={Cpu}>
          <div className="space-y-2">
            <p className="text-xs" style={{ color: VS.textDim }}>Chạy script huấn luyện CNN để nhận diện ký tự:</p>
            <CodeCmd code="cd backend && python train_cnn.py" />
            <p className="text-xs font-semibold" style={{ color: VS.text }}>Kiến trúc CNN (VGG-16 đơn giản hóa):</p>
            <pre className="p-3 rounded text-xs overflow-x-auto" style={{ backgroundColor: "#0D0D0D", color: VS.text, fontFamily: "'Consolas',monospace" }}>{`# train_cnn.py
import tensorflow as tf
from tensorflow.keras import layers, models

model = models.Sequential([
    layers.Conv2D(32, (3,3), activation='relu', input_shape=(32,32,1)),
    layers.MaxPooling2D(2,2),
    layers.Conv2D(64, (3,3), activation='relu'),
    layers.MaxPooling2D(2,2),
    layers.Conv2D(128, (3,3), activation='relu'),
    layers.Flatten(),
    layers.Dense(256, activation='relu'),
    layers.Dropout(0.5),
    layers.Dense(36, activation='softmax')  # 0-9 + A-Z
])
model.compile(optimizer='adam',
              loss='categorical_crossentropy',
              metrics=['accuracy'])
model.fit(X_train, y_train, epochs=50, batch_size=32,
          validation_data=(X_val, y_val))
model.save('models/cnn_model.h5')`}</pre>
            <p className="text-xs" style={{ color: VS.textDim }}>Thời gian train: ~2-4 giờ tùy phần cứng (có GPU nhanh hơn nhiều)</p>
            <button onClick={() => danhDauHoanThanh(4)} className="text-xs px-3 py-1 rounded flex items-center gap-1" style={{ backgroundColor: buocHoanThanh.includes(4) ? VS.success + "33" : "#094771", color: buocHoanThanh.includes(4) ? VS.success : VS.blueLight }}>
              {buocHoanThanh.includes(4) ? <CheckCircle size={11} /> : <Circle size={11} />} {buocHoanThanh.includes(4) ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
            </button>
          </div>
        </BuocTrienKhai>

        <BuocTrienKhai so={5} tieu_de="Huấn Luyện Mô Hình SVM" mo_ta="Train SVM để phân loại ký tự biển số" hoan_thanh={buocHoanThanh.includes(5)} icon={Cpu}>
          <div className="space-y-2">
            <CodeCmd code="cd backend && python train_svm.py" />
            <pre className="p-3 rounded text-xs overflow-x-auto" style={{ backgroundColor: "#0D0D0D", color: VS.text, fontFamily: "'Consolas',monospace" }}>{`# train_svm.py
from sklearn.svm import SVC
from sklearn.preprocessing import LabelEncoder
import pickle, numpy as np

# Trích xuất đặc trưng bằng CNN
features = extract_features(X_train, cnn_model)

# Huấn luyện SVM
svm = SVC(kernel='linear', C=1.0, probability=True)
svm.fit(features, y_train)

# Lưu mô hình
with open('models/svm_classifier.pkl', 'wb') as f:
    pickle.dump(svm, f)
print("Độ chính xác:", svm.score(X_test, y_test))`}</pre>
            <button onClick={() => danhDauHoanThanh(5)} className="text-xs px-3 py-1 rounded flex items-center gap-1" style={{ backgroundColor: buocHoanThanh.includes(5) ? VS.success + "33" : "#094771", color: buocHoanThanh.includes(5) ? VS.success : VS.blueLight }}>
              {buocHoanThanh.includes(5) ? <CheckCircle size={11} /> : <Circle size={11} />} {buocHoanThanh.includes(5) ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
            </button>
          </div>
        </BuocTrienKhai>

        <BuocTrienKhai so={6} tieu_de="Khởi Động Python API Server" mo_ta="Chạy Flask server cung cấp API nhận diện" hoan_thanh={buocHoanThanh.includes(6)} icon={Terminal}>
          <div className="space-y-2">
            <CodeCmd code="cd backend && python app.py" />
            <p className="text-xs" style={{ color: VS.textDim }}>Server sẽ chạy tại: <span style={{ color: VS.blueLight }}>http://localhost:5000</span></p>
            <p className="text-xs" style={{ color: VS.textDim }}>API Endpoints:</p>
            <div className="space-y-1">
              {[
                { method: "POST", url: "/api/nhan-dien", mo_ta: "Nhận diện biển số từ ảnh" },
                { method: "POST", url: "/api/nhan-dien-video", mo_ta: "Nhận diện từ luồng video" },
                { method: "GET", url: "/api/kiem-tra", mo_ta: "Kiểm tra trạng thái server" },
              ].map(({ method, url, mo_ta }) => (
                <div key={url} className="flex items-center gap-2 text-xs py-1" style={{ borderBottom: "1px solid #2A2A2A" }}>
                  <span className="px-1.5 py-0.5 rounded" style={{ backgroundColor: method === "POST" ? "#2A1400" : "#0D2A1E", color: method === "POST" ? VS.warning : VS.success, fontFamily: "monospace" }}>{method}</span>
                  <code style={{ color: VS.blueLight }}>{url}</code>
                  <span style={{ color: VS.textDim }}>{mo_ta}</span>
                </div>
              ))}
            </div>
            <button onClick={() => danhDauHoanThanh(6)} className="text-xs px-3 py-1 rounded flex items-center gap-1" style={{ backgroundColor: buocHoanThanh.includes(6) ? VS.success + "33" : "#094771", color: buocHoanThanh.includes(6) ? VS.success : VS.blueLight }}>
              {buocHoanThanh.includes(6) ? <CheckCircle size={11} /> : <Circle size={11} />} {buocHoanThanh.includes(6) ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
            </button>
          </div>
        </BuocTrienKhai>

        <BuocTrienKhai so={7} tieu_de="Triển Khai Giao Diện Web PHP" mo_ta="Copy source vào XAMPP và cấu hình" hoan_thanh={buocHoanThanh.includes(7)} icon={Globe}>
          <div className="space-y-2">
            <p className="text-xs" style={{ color: VS.textDim }}>Copy thư mục frontend vào XAMPP:</p>
            <CodeCmd code="xcopy frontend C:\xampp\htdocs\nhan-dien-bien-so /E /I" />
            <p className="text-xs" style={{ color: VS.textDim }}>Hoặc trên Linux/macOS:</p>
            <CodeCmd code="cp -r frontend /opt/lampp/htdocs/nhan-dien-bien-so" />
            <p className="text-xs" style={{ color: VS.textDim }}>Truy cập website tại: <span style={{ color: VS.blueLight }}>http://localhost/nhan-dien-bien-so</span></p>
            <button onClick={() => danhDauHoanThanh(7)} className="text-xs px-3 py-1 rounded flex items-center gap-1" style={{ backgroundColor: buocHoanThanh.includes(7) ? VS.success + "33" : "#094771", color: buocHoanThanh.includes(7) ? VS.success : VS.blueLight }}>
              {buocHoanThanh.includes(7) ? <CheckCircle size={11} /> : <Circle size={11} />} {buocHoanThanh.includes(7) ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
            </button>
          </div>
        </BuocTrienKhai>

        <BuocTrienKhai so={8} tieu_de="Kiểm Tra Toàn Bộ Hệ Thống" mo_ta="Chạy thử và kiểm tra tất cả tính năng" hoan_thanh={buocHoanThanh.includes(8)} icon={CheckCircle}>
          <div className="space-y-2">
            <div className="space-y-1">
              {[
                "Camera mở và hiển thị hình ảnh",
                "Nhận diện biển số khi xe vào cổng",
                "Thông tin lưu vào database MySQL",
                "Giao diện web hiển thị đúng",
                "Tính phí khi xe ra khỏi bãi",
                "Báo cáo thống kê doanh thu",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs py-1" style={{ color: VS.text }}>
                  <CheckCircle size={12} style={{ color: VS.success, flexShrink: 0 }} />
                  {item}
                </div>
              ))}
            </div>
            <p className="text-xs mt-2" style={{ color: VS.warning }}>
              ⚠️ Nếu camera không mở: Kiểm tra quyền truy cập camera trong hệ điều hành
            </p>
            <button onClick={() => danhDauHoanThanh(8)} className="text-xs px-3 py-1 rounded flex items-center gap-1" style={{ backgroundColor: buocHoanThanh.includes(8) ? VS.success + "33" : "#094771", color: buocHoanThanh.includes(8) ? VS.success : VS.blueLight }}>
              {buocHoanThanh.includes(8) ? <CheckCircle size={11} /> : <Circle size={11} />} {buocHoanThanh.includes(8) ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
            </button>
          </div>
        </BuocTrienKhai>
      </div>

      {/* TIẾN ĐỘ */}
      <div className="rounded-lg p-4" style={{ backgroundColor: VS.card, border: `1px solid ${VS.border}` }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold" style={{ color: VS.text }}>Tiến Độ Triển Khai</span>
          <span className="text-sm" style={{ color: VS.success }}>{buocHoanThanh.length}/8 ({Math.round(buocHoanThanh.length / 8 * 100)}%)</span>
        </div>
        <div className="rounded-full overflow-hidden" style={{ height: 8, backgroundColor: "#1E1E1E" }}>
          <div className="rounded-full h-full transition-all duration-500" style={{ width: `${buocHoanThanh.length / 8 * 100}%`, backgroundColor: VS.success }} />
        </div>
      </div>
    </div>
  );
}
