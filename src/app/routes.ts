import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { TongQuan } from "./components/TongQuan";
import { NhanDienBienSo } from "./components/NhanDienBienSo";
import { QuanLyPhuongTien } from "./components/QuanLyPhuongTien";
import { BaiGiuXe } from "./components/BaiGiuXe";
import { LichSuNhanDien } from "./components/LichSuNhanDien";
import { ThongKeBaoCao } from "./components/ThongKeBaoCao";
import { CoSoDuLieu } from "./components/CoSoDuLieu";
import { HuongDanTrienKhai } from "./components/HuongDanTrienKhai";
import { CaiDatHeThong } from "./components/CaiDatHeThong";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: TongQuan },
      { path: "nhan-dien", Component: NhanDienBienSo },
      { path: "phuong-tien", Component: QuanLyPhuongTien },
      { path: "bai-giu-xe", Component: BaiGiuXe },
      { path: "lich-su", Component: LichSuNhanDien },
      { path: "thong-ke", Component: ThongKeBaoCao },
      { path: "co-so-du-lieu", Component: CoSoDuLieu },
      { path: "huong-dan", Component: HuongDanTrienKhai },
      { path: "cai-dat", Component: CaiDatHeThong },
    ],
  },
]);
