<div align="center">

<img src="https://img.shields.io/badge/version-1.0.0-blue?style=for-the-badge" alt="Version">
<img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge" alt="License">
<img src="https://img.shields.io/badge/electron-42.x-47848F?style=for-the-badge&logo=electron&logoColor=white" alt="Electron">
<img src="https://img.shields.io/badge/TypeScript-4.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">

<br/>

# 🎮 SpriteSlicer Pro

**A professional, open-source sprite sheet slicer for game developers & pixel artists.**

**Công cụ cắt sprite sheet chuyên nghiệp, mã nguồn mở dành cho lập trình viên game & họa sĩ pixel art.**

[🇬🇧 English](#english) · [🇻🇳 Tiếng Việt](#tiếng-việt) · [✨ Features](#-features--tính-năng) · [⬇️ Download](#-download) · [🛠️ Development](#️-development--phát-triển) · [🤝 Contributing](#-contributing--đóng-góp)

</div>

---

## English

SpriteSlicer Pro is a free, open-source desktop application that lets you quickly slice sprite sheets into individual frames. It combines **intelligent automatic alpha detection**, **precision grid cutting**, and **free-hand manual drawing** — all wrapped in a beautiful, bilingual (EN/VI) dark-themed interface.

## Tiếng Việt

SpriteSlicer Pro là ứng dụng desktop miễn phí, mã nguồn mở giúp bạn cắt sprite sheet thành các frame riêng lẻ một cách nhanh chóng. Ứng dụng kết hợp **phát hiện alpha tự động thông minh**, **cắt lưới chính xác**, và **vẽ thủ công tự do** — tất cả trong giao diện dark mode đẹp mắt, hỗ trợ song ngữ (EN/VI).

---

## ✨ Features / Tính năng

### 🤖 Automatic Slicing / Cắt Tự Động
- Detects sprites via **BFS flood-fill** on the alpha channel — no manual work needed.
- **Configurable Alpha Threshold** slider (1–255) to tune sensitivity and ignore anti-aliasing noise.
- **Min Size Filter** — automatically discard tiny pixel dust and artifacts.
- **Extrude / Pad** — add a safe margin around each detected sprite for game engines.

> **VI:** Phát hiện sprite qua BFS trên kênh alpha, tùy chỉnh ngưỡng alpha bằng thanh trượt, lọc nhiễu và tự động thêm viền bảo vệ.

### 🔲 Grid Slicing / Cắt Theo Lưới
- Slice with a fixed **cell width × height**.
- Support **X/Y Offset** (starting point) and **X/Y Padding** (gap between cells).
- Empty cells are automatically skipped using the same alpha threshold.

> **VI:** Cắt theo lưới với kích thước ô cố định, hỗ trợ offset và padding, tự động bỏ qua ô trống.

### ✏️ Manual Draw / Vẽ Thủ Công
- **Left Click + Drag** anywhere on the image to draw a custom rectangular slice.
- Freely combine with Auto/Grid results — add missing sprites without losing existing ones.
- **Right Click** any slice to remove it instantly.
- **Space + Drag** or **Middle Click** to pan while drawing.

> **VI:** Vẽ vùng cắt tùy ý bằng chuột, kết hợp linh hoạt với chế độ Auto/Grid, xóa bằng chuột phải.

### 🖼️ Canvas Viewport
- **Smooth zoom** toward cursor position via mouse wheel (0.1× → 10×).
- **Pan** with Space + Drag or Middle Mouse Button — just like Photoshop/Figma.
- **Hover highlight** — real-time highlighting of the hovered slice.
- Subtle dot-grid background for precise visual alignment.

### 🌐 Bilingual UI / Giao Diện Song Ngữ
- Instantly toggle **English ↔ Tiếng Việt** via the globe button in the titlebar.
- Language preference is saved across sessions via `localStorage`.

### 💾 Export / Xuất File
- Choose an output folder via a native OS file dialog.
- Each sprite is saved as a separate **PNG** file, named `{filename}_000.png`, `{filename}_001.png`, etc.

---

## ⌨️ Keyboard Shortcuts / Phím tắt

| Shortcut | Action (EN) | Hành động (VI) |
|----------|-------------|----------------|
| `Ctrl + O` | Open image | Mở ảnh |
| `Ctrl + S` | Export sprites | Xuất sprites |
| `R` | Reset zoom to 100% | Đặt lại zoom về 100% |
| `Delete` | Clear workspace | Xóa không gian làm việc |
| `Space + Drag` | Pan canvas | Di chuyển canvas |
| `Scroll Wheel` | Zoom in / out | Phóng to / Thu nhỏ |
| `Right Click` | Delete hovered slice | Xóa vùng cắt đang chọn |

---

## 📦 Download

> Releases will be available on the [GitHub Releases](https://github.com/nhatv/SpriteSlicer-Pro/releases) page.

| Platform | Format |
|----------|--------|
| 🪟 Windows | `.exe` (Squirrel installer) |
| 🍎 macOS | `.zip` |
| 🐧 Linux | `.deb` / `.rpm` |

---

## 🛠️ Development / Phát Triển

### Prerequisites / Yêu cầu

- [Node.js](https://nodejs.org/) ≥ 18
- npm ≥ 9

### Install / Cài đặt

```bash
git clone https://github.com/nhatv/SpriteSlicer-Pro.git
cd SpriteSlicer-Pro
npm install
```

### Run / Chạy thử

```bash
npm run start
```

Vite HMR is enabled — changes to `src/renderer.ts` and `src/index.css` reflect instantly without restarting.

> **VI:** Vite HMR được bật — thay đổi trong `src/renderer.ts` và `src/index.css` cập nhật ngay lập tức.

### Build & Package / Đóng gói

```bash
# Build installer for current platform
npm run make

# Package without installer
npm run package
```

Output is placed in the `out/` directory.

### Lint

```bash
npm run lint
```

---

## 🏗️ Project Structure / Cấu trúc dự án

```
SpriteSlicer-Pro/
├── src/
│   ├── main.ts              # Electron main process — window, IPC, file I/O
│   ├── preload.ts           # Context bridge — exposes safe APIs to renderer
│   ├── renderer.ts          # UI logic — slicing algorithms, canvas, i18n engine
│   └── index.css            # All styles — design tokens, components, animations
├── index.html               # App shell — markup with data-i18n hooks
├── forge.config.ts          # Electron Forge build configuration
├── vite.main.config.ts      # Vite config for main process
├── vite.renderer.config.ts  # Vite config for renderer
└── tsconfig.json
```

---

## 🧠 Slicing Algorithm / Thuật Toán Cắt

The automatic detection uses an optimized **Breadth-First Search (BFS)** directly on the image's raw RGBA pixel data:

1. Scan every pixel — if `alpha ≥ threshold` and not yet visited → start a BFS region.
2. BFS expands to 4-connected neighbors that also exceed the threshold.
3. The bounding box of the entire region becomes one `Rect` (sprite).
4. Rects smaller than `minSize` are discarded as noise.
5. Each rect is optionally expanded by the `pad` value, clamped to image bounds.

> **VI:** Thuật toán phát hiện tự động dùng BFS tối ưu trực tiếp trên dữ liệu pixel RGBA thô. Quét từng pixel theo ngưỡng alpha, BFS mở rộng ra các pixel liền kề, hộp bao trở thành sprite. Lọc nhiễu theo kích thước tối thiểu và mở rộng viền tùy chọn.

---

## 🤝 Contributing / Đóng Góp

All contributions are welcome! / Mọi đóng góp đều được chào đón!

1. **Fork** the repository
2. Create a branch: `git checkout -b feat/amazing-feature`
3. Commit: `git commit -m 'feat: add amazing feature'`
4. Push: `git push origin feat/amazing-feature`
5. Open a **Pull Request**

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

### Roadmap / Kế hoạch phát triển

- [ ] Thumbnail preview panel showing all extracted sprites
- [ ] Undo / Redo history for slice operations
- [ ] Export metadata as JSON / XML (Unity, Godot, Phaser formats)
- [ ] Batch processing multiple sprite sheets
- [ ] More language support (Japanese, Korean, Chinese, ...)
- [ ] Light theme option

---

## ☕ Support / Ủng hộ tác giả

If you find this project helpful, you can support me via:

> Nếu dự án này hữu ích với bạn, bạn có thể ủng hộ tác giả qua:

| Method | Info |
|--------|------|
| 📱 **MoMo** | `0348253995` |
| 🏦 **Techcombank (TCB)** | `8010092003` — Vũ Minh Nhật |
| 📧 **Email** | nhatvu10092003@gmail.com |

Thank you for your support! / Cảm ơn bạn rất nhiều! 💙

---

## 📄 License / Giấy phép

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

> Dự án được cấp phép theo **Giấy phép MIT** — xem file [LICENSE](LICENSE) để biết chi tiết.

---

<div align="center">

Made with ❤️ by **Nhật Vũ** ([@nhatv](https://github.com/nhatv))

📧 nhatvu10092003@gmail.com

[🐛 Report a Bug](https://github.com/nhatv/SpriteSlicer-Pro/issues) · [💡 Request a Feature](https://github.com/nhatv/SpriteSlicer-Pro/issues) · [⭐ Star this repo](https://github.com/nhatv/SpriteSlicer-Pro)

</div>
