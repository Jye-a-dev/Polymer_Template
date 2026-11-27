# Polymer 3 Production Template (`polymer_template`)

Template Frontend chuẩn **Production-ready** xây dựng trên **Polymer 3 (ES Modules + W3C Web Components)**, **TypeScript Strict**, **Vite**, và **Tailwind CSS v4**, tối ưu cho cả làm việc **Solo** lẫn **Team** (chỉ cần `git clone`, chỉnh `.env`, chạy `npm install` là code ngay).

---

## Tech Stack

| Công nghệ                                  | Phiên bản (`package.json`)       | Vai trò                                            |
| :----------------------------------------- | :------------------------------- | :------------------------------------------------- |
| `@polymer/polymer`                         | `^3.5.2`                         | Core Web Components (`PolymerElement`, Shadow DOM) |
| `@polymer/decorators`                      | `^3.0.0`                         | Decorators (`@customElement`, `@property`)         |
| `@vaadin/router`                           | `^2.0.1`                         | Client-side routing cho Web Components             |
| `tailwindcss` / `@tailwindcss/vite`        | `^4.3.5`                         | Styling utility-first v4, chia sẻ vào Shadow DOM   |
| `zod`                                      | `^4.6.7`                         | Validate biến môi trường và schema dữ liệu         |
| `lucide`                                   | `^1.82.0`                        | Bộ icon SVG nhẹ, tree-shakable                     |
| `clsx` + `tailwind-merge`                  | `^2.1.1` / `^3.7.1`              | Gộp và xử lý xung đột class Tailwind               |
| `vite`                                     | `^8.4.0`                         | Build tool & Dev server                            |
| `typescript`                               | `^6.0.3`                         | TypeScript Strict Mode                             |
| `eslint` + `eslint-plugin-wc`              | `^10.15.0` / `^3.1.0`            | Linting chuẩn Web Components (Flat Config)         |
| `prettier` + `prettier-plugin-tailwindcss` | `^3.10.1` / `^0.8.1`             | Format code và tự động sắp xếp class Tailwind      |
| `husky` + `lint-staged` + `commitlint`     | `^9.1.7` / `^17.6.2` / `^21.2.4` | Git hooks kiểm tra chất lượng trước khi commit     |

---

## Yêu cầu hệ thống

- **Node.js**: Phiên bản `26` (xem file `.nvmrc`).
- **npm**: `>= 10.x`
- **VS Code Extensions khuyến nghị** (đã khai báo sẵn trong `.vscode/extensions.json`):
  - `dbaeumer.vscode-eslint`
  - `esbenp.prettier-vscode`
  - `bradlc.vscode-tailwindcss`
  - `runem.lit-plugin`

---

## Quick Start

```bash
# 1. Clone repository
git clone <repo-url> polymer_template
cd polymer_template

# 2. Tạo file biến môi trường từ mẫu
cp .env.example .env

# 3. Cài đặt dependencies
npm install

# 4. Chạy dev server (mặc định http://localhost:5000)
npm run dev
```

---

## Biến môi trường (`.env`)

Mọi biến môi trường được validate lúc khởi động tại `src/config/env.ts` bằng Zod.

| Biến                | Mặc định                    | Mô tả                                                             |
| :------------------ | :-------------------------- | :---------------------------------------------------------------- |
| `PORT`              | `5000`                      | Cổng chạy `vite dev` và `vite preview` (đọc bởi `vite.config.ts`) |
| `VITE_APP_URL`      | `http://localhost:5000`     | URL public của ứng dụng frontend                                  |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Base URL cho `httpClient` trong `src/lib/http-client.ts`          |

> Để đổi cổng chạy local, chỉ cần sửa `PORT=5000` trong `.env` (không cần sửa `package.json`).

---

## Cấu trúc thư mục & Nguyên tắc phân chia code

```text
src/
├── assets/                 # Tài nguyên tĩnh (ảnh, font, svg)
├── components/
│   └── ui/                 # UI Custom Elements dùng chung toàn app (app-button, app-input)
├── config/
│   └── env.ts              # Validate & export biến môi trường typed bằng Zod
├── features/               # Các module nghiệp vụ độc lập (Feature-based)
│   └── example/
│       ├── api/            # Gọi API riêng của feature
│       ├── components/     # Polymer Custom Elements nội bộ của feature
│       ├── schemas/        # Zod validation schemas
│       ├── services/       # Business logic & state nội bộ
│       └── types/          # TypeScript types/interfaces riêng
├── layouts/                # Khung giao diện chính sử dụng <slot> (main-layout.ts)
├── lib/                    # Hạ tầng dùng chung (http-client.ts)
├── pages/                  # Page elements MỎNG, chỉ ánh xạ route sang feature component
├── router/                 # Cấu hình định tuyến tập trung với @vaadin/router
├── stores/                 # Global reactive store chia sẻ state giữa các Web Components
├── styles/
│   ├── global.css          # @import "tailwindcss";
│   └── shared-styles.ts    # Constructable Stylesheet chia sẻ Tailwind v4 vào Shadow DOM
├── types/                  # Global TypeScript interfaces (ApiResponse, PaginatedResponse)
├── utils/                  # Tiện ích dùng chung (cn.ts)
├── app-root.ts             # Root PolymerElement (<app-root>) chứa router outlet
└── main.ts                 # Entry point nạp styles, env và đăng ký <app-root>
```

### Quy tắc đặt code

- `src/pages/`: Chỉ làm nhiệm vụ định tuyến mỏng (render root component của feature). Không viết logic nghiệp vụ hay gọi API trực tiếp ở đây.
- `src/features/<feature>/`: Chứa toàn bộ UI, API, schema, service và types của một nghiệp vụ cụ thể.
- `src/components/ui/`: Chỉ chứa các UI primitives tái sử dụng nhiều nơi, không gắn với nghiệp vụ cụ thể.
- `src/stores/`: Chứa state dùng chung xuyên suốt nhiều feature hoặc layout (ví dụ: theme, auth session, app metadata).

---

## NPM Scripts

| Lệnh                 | Mô tả                                                                      |
| :------------------- | :------------------------------------------------------------------------- |
| `npm run dev`        | Khởi chạy Vite dev server theo `PORT` trong `.env`                         |
| `npm run build`      | Kiểm tra TypeScript (`tsc --noEmit`) và đóng gói production (`vite build`) |
| `npm run preview`    | Xem trước bản build production theo `PORT` trong `.env`                    |
| `npm run type-check` | Kiểm tra toàn bộ lỗi TypeScript Strict                                     |
| `npm run lint`       | Chạy ESLint (Flat Config + `eslint-plugin-wc`)                             |
| `npm run format`     | Format toàn bộ source code bằng Prettier + Tailwind plugin                 |

---

## Quy ước Git Commit (Conventional Commits)

Repository sử dụng **Husky** + **Commitlint** để kiểm tra code và message trước mỗi commit:

- `feat:` Thêm tính năng mới
- `fix:` Sửa lỗi
- `docs:` Cập nhật tài liệu
- `refactor:` Tái cấu trúc code không làm thay đổi hành vi
- `chore:` Cập nhật cấu hình, dependencies, build scripts

Ví dụ:

```bash
git commit -m "feat(example): add zod validation for example form"
```
