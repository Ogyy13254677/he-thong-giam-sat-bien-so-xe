import { useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router";
import {
  LayoutDashboard,
  Camera,
  Car,
  ParkingSquare,
  History,
  BarChart3,
  Database,
  BookOpen,
  Settings,
  Menu,
  X,
  Cpu,
  Bell,
  User,
  ChevronRight,
  Wifi,
  WifiOff,
  Activity,
} from "lucide-react";

const menuItems = [
  { path: "/", label: "Tổng Quan", icon: LayoutDashboard, nhom: "CHÍNH" },
  { path: "/nhan-dien", label: "Nhận Diện Biển Số", icon: Camera, nhom: "CHÍNH" },
  { path: "/phuong-tien", label: "Quản Lý Phương Tiện", icon: Car, nhom: "QUẢN LÝ" },
  { path: "/bai-giu-xe", label: "Bãi Giữ Xe", icon: ParkingSquare, nhom: "QUẢN LÝ" },
  { path: "/lich-su", label: "Lịch Sử Nhận Diện", icon: History, nhom: "QUẢN LÝ" },
  { path: "/thong-ke", label: "Thống Kê & Báo Cáo", icon: BarChart3, nhom: "BÁO CÁO" },
  { path: "/co-so-du-lieu", label: "Cơ Sở Dữ Liệu", icon: Database, nhom: "BÁO CÁO" },
  { path: "/huong-dan", label: "Hướng Dẫn Triển Khai", icon: BookOpen, nhom: "HỆ THỐNG" },
  { path: "/cai-dat", label: "Cài Đặt Hệ Thống", icon: Settings, nhom: "HỆ THỐNG" },
];

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [ketNoi] = useState(true);
  const location = useLocation();

  const nhomMenu: Record<string, typeof menuItems> = {};
  menuItems.forEach((item) => {
    if (!nhomMenu[item.nhom]) nhomMenu[item.nhom] = [];
    nhomMenu[item.nhom].push(item);
  });

  const tenTrang = menuItems.find((m) => m.path === location.pathname)?.label ?? "Tổng Quan";

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: "#1E1E1E", color: "#CCCCCC", fontFamily: "'Segoe UI', sans-serif" }}>
      {/* THANH BÊN (SIDEBAR) */}
      <aside
        className="flex flex-col flex-shrink-0 transition-all duration-300 overflow-hidden"
        style={{
          width: sidebarOpen ? 260 : 0,
          backgroundColor: "#252526",
          borderRight: "1px solid #3C3C3C",
          minWidth: sidebarOpen ? 260 : 0,
        }}
      >
        {/* Logo / Tiêu đề */}
        <div className="flex items-center gap-3 px-4 py-4" style={{ borderBottom: "1px solid #3C3C3C", backgroundColor: "#007ACC" }}>
          <div className="flex items-center justify-center rounded-lg" style={{ width: 38, height: 38, backgroundColor: "rgba(255,255,255,0.2)" }}>
            <Cpu size={22} color="#FFFFFF" />
          </div>
          <div className="overflow-hidden">
            <div className="text-white font-semibold text-sm truncate">Nhận Diện Biển Số</div>
            <div className="text-xs truncate" style={{ color: "rgba(255,255,255,0.75)" }}>AI Vision System v2.0</div>
          </div>
        </div>

        {/* Trạng thái kết nối camera */}
        <div className="flex items-center gap-2 px-4 py-2" style={{ backgroundColor: "#1E1E1E", borderBottom: "1px solid #3C3C3C" }}>
          {ketNoi ? (
            <Wifi size={12} style={{ color: "#4EC9B0" }} />
          ) : (
            <WifiOff size={12} style={{ color: "#F44747" }} />
          )}
          <span className="text-xs" style={{ color: ketNoi ? "#4EC9B0" : "#F44747" }}>
            {ketNoi ? "Camera đang hoạt động" : "Mất kết nối"}
          </span>
          <Activity size={12} style={{ color: "#4EC9B0", marginLeft: "auto" }} className={ketNoi ? "animate-pulse" : ""} />
        </div>

        {/* Menu điều hướng */}
        <nav className="flex-1 overflow-y-auto py-2">
          {Object.entries(nhomMenu).map(([nhom, items]) => (
            <div key={nhom} className="mb-1">
              <div className="px-4 py-2 text-xs font-semibold tracking-widest" style={{ color: "#858585" }}>
                {nhom}
              </div>
              {items.map((item) => {
                const isActive = item.path === "/" ? location.pathname === "/" : location.pathname.startsWith(item.path);
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className="flex items-center gap-3 px-4 py-2 mx-1 rounded cursor-pointer transition-all duration-150 group"
                    style={{
                      backgroundColor: isActive ? "#094771" : "transparent",
                      color: isActive ? "#FFFFFF" : "#CCCCCC",
                      borderLeft: isActive ? "2px solid #007ACC" : "2px solid transparent",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = "#2A2D2E";
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                    }}
                  >
                    <Icon size={16} style={{ color: isActive ? "#4FC3F7" : "#858585", flexShrink: 0 }} />
                    <span className="text-sm truncate">{item.label}</span>
                    {isActive && <ChevronRight size={12} style={{ marginLeft: "auto", color: "#4FC3F7" }} />}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Thông tin nhóm */}
        <div className="px-4 py-3" style={{ borderTop: "1px solid #3C3C3C", backgroundColor: "#1A1A1A" }}>
          <div className="text-xs" style={{ color: "#858585" }}>Đề Tài Nghiên Cứu</div>
          <div className="text-xs mt-1" style={{ color: "#4FC3F7" }}>Nhóm CNPM - Khoa Công Nghệ</div>
          <div className="text-xs" style={{ color: "#858585" }}>Năm học 2025 - 2026</div>
        </div>
      </aside>

      {/* NỘI DUNG CHÍNH */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* THANH TIÊU ĐỀ */}
        <header className="flex items-center gap-3 px-4 py-2 flex-shrink-0" style={{ backgroundColor: "#323233", borderBottom: "1px solid #3C3C3C", height: 48 }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center justify-center rounded transition-colors"
            style={{ width: 32, height: 32, color: "#CCCCCC" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#3C3C3C")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "transparent")}
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <div className="flex items-center gap-2">
            <span className="text-sm" style={{ color: "#858585" }}>Hệ Thống NDBSX</span>
            <ChevronRight size={14} style={{ color: "#858585" }} />
            <span className="text-sm" style={{ color: "#CCCCCC" }}>{tenTrang}</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Thời gian thực */}
            <div className="text-xs px-2 py-1 rounded" style={{ backgroundColor: "#252526", color: "#4FC3F7", border: "1px solid #3C3C3C" }}>
              <span id="clock">{new Date().toLocaleTimeString("vi-VN")}</span>
            </div>

            {/* Thông báo */}
            <button
              className="relative flex items-center justify-center rounded transition-colors"
              style={{ width: 32, height: 32, color: "#CCCCCC" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#3C3C3C")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "transparent")}
            >
              <Bell size={16} />
              <span className="absolute top-1 right-1 rounded-full" style={{ width: 6, height: 6, backgroundColor: "#F44747" }}></span>
            </button>

            {/* Tài khoản */}
            <div className="flex items-center gap-2 px-2 py-1 rounded cursor-pointer" style={{ backgroundColor: "#252526", border: "1px solid #3C3C3C" }}>
              <div className="flex items-center justify-center rounded-full" style={{ width: 22, height: 22, backgroundColor: "#007ACC" }}>
                <User size={12} color="#FFF" />
              </div>
              <span className="text-xs" style={{ color: "#CCCCCC" }}>Quản Trị Viên</span>
            </div>
          </div>
        </header>

        {/* NỘI DUNG TRANG */}
        <main className="flex-1 overflow-y-auto" style={{ backgroundColor: "#1E1E1E" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
