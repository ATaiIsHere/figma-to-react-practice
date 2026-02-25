# Copilot 元件生成規範

This file defines the rules for generating React components in this design system.
When generating any component, follow ALL rules in this file precisely.

---

## 專案技術棧

- **Framework**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4（CSS-based config，使用 Semantic CSS Variables）
- **Testing**: Vitest + @testing-library/react
- **Build**: Vite
- **Storybook**: v10

---

## 元件來源：figma-components.json

所有待開發的元件清單定義在專案根目錄的 **`figma-components.json`**。

### Agent 工作流程

**Step 0 — 開始任何元件開發前，先查 manifest**

```
1. 讀取 figma-components.json
2. 找出 status = "not-started" 的元件
3. 從 figmaPageUrl 取得 Figma 頁面連結
4. 讀取該頁面找到 componentSet 的 nodeId
5. 按照下方「不得推測 Figma 屬性名稱」流程繼續
```

### Status 欄位意義

| status | 說明 |
|--------|------|
| `not-started` | 尚未開發 |
| `in-progress` | 開發中（agent 正在處理）|
| `done` | 四件套已完成且測試通過 |

### Complexity 欄位意義

| complexity | 說明 |
|------------|------|
| `low` | 純樣式元件，無外部依賴 |
| `medium` | 有 state 或 compound 結構 |
| `high` | 需要第三方套件或複雜邏輯 |

> **每次完成一個元件後**，必須將 `figma-components.json` 中對應的 `status` 更新為 `"done"`，並填入 `componentSetId`。

---

## ⛔ 最高優先規則：不得推測 Figma 屬性名稱

生成元件之前，**必須**先透過 Figma MCP 或 REST API 讀取目標元件的 `componentPropertyDefinitions`，
取得所有 Property 名稱與完整枚舉值，**再**開始寫任何程式碼。

**禁止**根據直覺、命名慣例、或其他框架（如 shadcn/ui）推測 Figma 的 Property 名稱。

### 必要的 Figma 資料讀取步驟

開始任何新元件之前，必須執行以下步驟：

**Step 1 — 取得 componentSet node ID**

先用 Figma MCP 搜尋元件名稱，或從設計師提供的 Figma URL 中取得 `node-id`。

> ⚠️ **格式注意**：Figma URL 中的 `node-id` 使用**連字號** (`9-1071`)，
> 但 MCP API 的 `nodeId` 參數使用**冒號** (`9:1071`)，兩者必須轉換。
> - URL: `?node-id=9-1071` → API: `nodeId: "9:1071"`

**Step 2 — 讀取 `componentPropertyDefinitions` 與 layout 結構**

依照 `.github/skills/figma-implement-design/SKILL.md` 的流程，使用 Figma MCP 的 `get_design_context` 讀取 componentSet 節點（加 `depth: 3` 取得子元素結構）：

```
fileKey: awmp5bjhM7himC7J6CFNZJ
nodeId: <componentSet 的 node ID>
depth: 3   ← 取得子元素 layout 資料
```

**2a — 從 `componentPropertyDefinitions` 取得 prop 資訊**

找到每個 Property 的：
- **type**：`VARIANT` / `BOOLEAN` / `TEXT` / `INSTANCE_SWAP`
- **variantOptions**：所有枚舉值（僅 VARIANT type 有此欄位）

每種 type 對應不同的 `figma.*` 函式，**不可混用**：

| Figma Property type | 使用函式 | 範例 |
|---------------------|----------|------|
| `VARIANT` | `figma.enum("PropName", {...})` | Variant、Size、Roundness |
| `BOOLEAN` | `figma.boolean("PropName")` | HasIcon、IsLoading |
| `TEXT` | `figma.textContent("PropName")` | Label、Placeholder |
| `INSTANCE_SWAP` | `figma.instance("PropName")` | LeadingIcon、Avatar |

**2b — 從 `nodes` 與 `globalVars.styles` 讀取 layout 結構**

⚠️ **這步驟是 layout 正確性的關鍵，必須執行，不可跳過。**

從回傳的 nodes 資料中，分析**根節點**與**每個子節點**的 layout：

| 需讀取的欄位 | 說明 | 影響實作 |
|---|---|---|
| `layout.mode` | `row` / `column` / `none` | 決定 `flex-row` 或 `flex-col` 或 `relative` |
| `layout.gap` | 子元素間距 | `gap-*` |
| `layout.padding` | 內距 | `p-*` / `px-*` / `py-*` |
| `layout.alignItems` | 交叉軸對齊（容器） | `items-center` 等 |
| `layout.justifyContent` | 主軸對齊（容器） | `justify-center` 等 |
| `layout.alignSelf` | 子節點自身對齊 | `self-stretch` / `self-center` 等 |
| `layout.sizing.horizontal/vertical` | `fill` / `hug` / `fixed` | `w-full` / `w-fit` / 固定寬 |
| `layout.clip` | 超出裁切 | `overflow-hidden` |
| `children[]` 順序 | 子元素的排列與角色 | DOM 結構與元素順序（mode=none 時後面的層在上方） |

**layout.mode 轉換規則：**

| Figma layout.mode | React/Tailwind 實作 |
|---|---|
| `row` | `flex flex-row` |
| `column` | `flex flex-col` |
| `none` | `relative`（子元素用絕對定位） |

**sizing 轉換規則：**

| Figma sizing | React/Tailwind 實作 |
|---|---|
| `fill` | `flex-1` 或 `w-full` / `h-full` |
| `hug` | `w-fit` / `h-fit`（或不設定） |
| `fixed` | 對應固定寬高（若需 pixel 精確則用 inline style） |

> **⚠️ 特別警告**：若根節點 `layout.mode = row`，且子元素包含按鈕與內容區，
> 按鈕必須是 **flex 子元素**（平行並排），**不得**使用 `absolute` 定位疊在內容上。
> `absolute` 定位只適用於根節點 `layout.mode = none` 的情況。

**2c — 從 `globalVars.styles` 讀取視覺樣式**

⚠️ **這步驟決定每個 variant 的正確顏色與視覺細節，必須執行，不可跳過。**

必須讀取每個 variant 節點（含 State 各值）的以下欄位，才能正確推導 Tailwind 類別：

| 需讀取的欄位 | 說明 | 影響實作 |
|---|---|---|
| `nodes[].fills → fill_*` | 各 variant / state 的背景與前景色 | 每個 cva variant 的 `bg-*` / `text-*` 選用正確 semantic token |
| `nodes[].strokes → stroke_*` | 邊框顏色與粗細（`strokeWeight`） | `border` 顏色與寬度 |
| `nodes[].borderRadius` | 各節點圓角（可與根節點不同） | `rounded-*` |
| `nodes[].effects → shadow-*` | 陰影（已命名為 shadow-sm / shadow-md 等） | `shadow-*` class |
| `nodes[].opacity` | 節點層級透明度 | disabled 狀態的 `opacity-*` |
| `globalVars.styles.textStyle_*` | fontFamily / fontSize / fontWeight / lineHeight / letterSpacing | `text-*` / `font-*` / `leading-*` / `tracking-*` |

**State variant 視覺差異提取規則：**

Figma 的 `State` VARIANT 中每個值（Default / Hover & Active / Focus / Disabled）的 **fill 差異**，
直接對應到 Tailwind 的互動偽類：

| Figma State | 讀取哪個節點的 fill | 轉換為 |
|---|---|---|
| `Default` | State=Default 節點的 fill | 基本 `bg-*` / `text-*` |
| `Hover & Active` | State=Hover 節點的 fill | `hover:bg-*` / `active:bg-*` |
| `Focus` | State=Focus 節點的 fill / stroke | `focus-visible:ring-*` |
| `Disabled` | State=Disabled 節點的 opacity | `disabled:opacity-*` |

> **⚠️ 禁止猜測顏色**：每個 variant 的 hover/bg 色必須來自對應 State 節點的 fill，
> 不得使用 `hover:opacity-90` 等通用寫法替代（除非 Figma 設計本身就是 opacity 變化）。

**fill → semantic token 對照規則：**

讀到 fill 的 hex/rgba 值後，必須對照 `globals.css` 中的 semantic CSS variables，
選用最接近的 token，**不得 hardcode 顏色值**：

| Figma fill 值（參考） | 對應 semantic token |
|---|---|
| `#171717` / `#0A0A0A` | `--color-primary` / `--color-foreground` |
| `#FFFFFF` / `rgba(255,255,255,0)` | `--color-background` / transparent |
| `#E5E5E5` / `#D4D4D4` | `--color-border` |
| `#F5F5F5` / `#FAFAFA` | `--color-muted` / `--color-accent` |
| `rgba(255,255,255,0.1)` | `--color-accent` 或 `bg-white/10` |

**Step 3 — 建立對照表，再寫程式碼**

將以下**三份對照表**整理完畢後，才可以開始寫元件程式碼：
1. **Props 對照表**：Figma Property → TypeScript prop
2. **Layout 結構表**：根節點與關鍵子節點的 layout.mode、children 順序、sizing
3. **視覺樣式表**：各 variant/state 的 fill → semantic token、stroke、radius、shadow

三份對照表都必須附在 `.figma.tsx` 的 JSDoc 註解中，作為程式碼結構決策的唯一依據。ㄍ
### 對照表格式（生成前必須先產出）

```
## Figma componentPropertyDefinitions（Button）

| Figma Property | Type    | Figma 枚舉值                                     | React prop   | TypeScript type                                         |
|----------------|---------|--------------------------------------------------|--------------|---------------------------------------------------------|
| Variant        | VARIANT | Primary, Secondary, Outline, Ghost, Destructive  | variant      | "default"\|"secondary"\|"outline"\|"ghost"\|"destructive" |
| Size           | VARIANT | Default, Small, Large, Extra Large, Mini          | size         | "default"\|"sm"\|"lg"\|"xl"\|"mini"                    |
| Roundness      | VARIANT | Default, Full                                    | rounded      | "default"\|"full"                                       |
| State          | VARIANT | Default, Hover & Active, Focus, Disabled         | —            | 僅 disabled prop（State=Disabled → disabled={true}）   |
| Label          | TEXT    | —                                                | children     | React.ReactNode                                         |

> **State property 特殊規則**：Figma 的 `State` VARIANT 代表視覺偽狀態，大多數值**不應**轉為 React prop：
> - `Default` → 不處理（基本樣式）
> - `Hover & Active` → Tailwind `:hover` / `:active` CSS，**不建立 prop**
> - `Focus` → Tailwind `:focus-visible` CSS，**不建立 prop**
> - `Disabled` → HTML `disabled` attribute，**建立 prop**（`disabled={true}`）

## Layout 結構（Button 根節點）

| 節點 | layout.mode | children 順序 | sizing | 備註 |
|------|-------------|--------------|--------|------|
| 根節點 | row | [left-icon?, label, right-icon?] | hug | flex flex-row |

## 視覺樣式（Button — 各 variant 的 fill / stroke / shadow）

| Variant | State | fill（背景） | fill（文字） | stroke | shadow | opacity | → Tailwind |
|---------|-------|------------|------------|--------|--------|---------|-----------|
| Primary | Default | #171717 | #FFFFFF | — | — | 1 | `bg-[var(--color-primary)] text-[var(--color-primary-foreground)]` |
| Primary | Hover | #0A0A0A | #FFFFFF | — | — | 1 | `hover:bg-neutral-950` |
| Primary | Disabled | #171717 | #FFFFFF | — | — | 0.5 | `disabled:opacity-50` |
| Outline | Default | transparent | #171717 | #E5E5E5 / 1px | — | 1 | `border border-[var(--color-border)] bg-transparent` |
```

---

### 每個元件必須產出四個檔案（四件套：Four-piece set）

```
src/components/{ComponentName}/
  {ComponentName}.tsx        # 元件本體
  {ComponentName}.test.tsx   # 單元測試
  {ComponentName}.figma.tsx  # Figma Code Connect 映射
  {ComponentName}.stories.tsx # Storybook stories
  index.ts                   # 統一匯出
```

### 命名規範

| 項目 | 規範 | 範例 |
|------|------|------|
| 元件檔名 | PascalCase | `Button.tsx` |
| Props 介面 | `{ComponentName}Props` | `ButtonProps` |
| 匯出方式 | named export（不用 default） | `export function Button` |
| CSS class | Tailwind utility（不寫 CSS modules） | `className="..."` |

---

## Tailwind 使用規範

### ✅ 必須使用 Semantic CSS Variables（定義於 `src/styles/globals.css`）

```tsx
// ✅ 正確：使用 semantic token
className="bg-[var(--color-primary)] text-[var(--color-primary-foreground)]"

// ✅ 正確：使用 Tailwind 的 Primitive 顏色（直接用色階）
className="text-neutral-900"

// ❌ 禁止：hardcode 顏色值
className="bg-[#171717]"

// ❌ 禁止：使用 style prop 處理顏色
style={{ backgroundColor: '#171717' }}
```

### 可用的 Semantic CSS Variables

```
背景/前景：  --color-background, --color-foreground
主色：       --color-primary, --color-primary-foreground
次要色：     --color-secondary, --color-secondary-foreground
靜音色：     --color-muted, --color-muted-foreground
強調色：     --color-accent, --color-accent-foreground
危險色：     --color-destructive, --color-destructive-foreground
邊框：       --color-border, --color-input, --color-ring
卡片：       --color-card, --color-card-foreground
彈出層：     --color-popover, --color-popover-foreground
圓角：       --radius（預設），--radius-sm, --radius-md, --radius-lg, --radius-xl
```

### 互動狀態（hover/focus/disabled）

```tsx
// 使用 Tailwind 原生 variant
className="hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] disabled:opacity-50 disabled:pointer-events-none"
```

---

## Props 設計規範

### 嚴格根據 Figma `componentPropertyDefinitions` 定義 props

**不得**使用推測值。所有 variant 名稱必須來自 Step 2 讀取的真實資料。

```tsx
// ✅ 正確：來自 Figma componentPropertyDefinitions 的真實枚舉值
// Figma Variant "Primary" → "default"、"Secondary" → "secondary" ...
type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive";

// ❌ 禁止：推測 Figma 有 "Link" variant（需先查 API 確認）
type ButtonVariant = "default" | ... | "link";
```

### Code-only Variants（程式碼擴充，非 Figma 來源）

若需要新增 Figma 中不存在的 variant（例如商業邏輯需要），必須：

1. 在 `.tsx` 的 cva 定義旁加上明確註解
2. **不得**出現在 `.figma.tsx` 的 `figma.enum(...)` 中

```tsx
// Button.tsx
const buttonVariants = cva("", {
  variants: {
    variant: {
      default: "...",
      secondary: "...",
      // ↓ code-only：Figma 無此 variant，純前端擴充
      link: "bg-transparent text-[var(--color-primary)] underline-offset-4 hover:underline",
    },
  },
});
```

### 必須繼承原生 HTML 元素的 props

```tsx
// ✅ Button 必須繼承 HTMLButtonElement
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

// ✅ Input 必須繼承 HTMLInputElement
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}
```

### 使用 `class-variance-authority`（cva）管理 variant 樣式

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // base styles
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] hover:opacity-90",
        // ... 其他 variant
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
```

---

## Utils 工具函式

所有元件都必須使用 `@/lib/utils` 中的 `cn()` 合併 className：

```tsx
// src/lib/utils.ts（已建立）
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## 測試規範（{ComponentName}.test.tsx）

每個測試檔案必須涵蓋以下測試：

```tsx
describe("{ComponentName}", () => {
  // 1. 渲染測試：確認基本渲染不 crash
  it("renders without crashing", () => { ... });

  // 2. Snapshot 測試：default variant
  it("matches snapshot for default variant", () => { ... });

  // 3. Props 測試：每個 variant 測一個
  it("applies correct classes for each variant", () => { ... });

  // 4. 互動測試：onClick、onChange 等事件
  it("calls onClick when clicked", () => { ... });

  // 5. disabled 狀態測試
  it("is disabled when disabled prop is passed", () => { ... });

  // 6. Accessibility 測試：使用 aria-* 屬性
  it("has correct accessibility attributes", () => { ... });

  // 7. ref forwarding 測試
  it("forwards ref correctly", () => { ... });
});
```

---

## Figma Code Connect 規範（{ComponentName}.figma.tsx）

> **重要**：`.figma.tsx` 中所有 `figma.enum("PropertyName", {...})` 的 key，
> 必須與 `componentPropertyDefinitions` 的枚舉值**完全一致**（區分大小寫、空格）。
> 不得縮寫、不得猜測。

```tsx
import figma from "@figma/code-connect";
import { ComponentName } from "./ComponentName";

/**
 * ✅ 必填：在此列出從 Figma API 讀取的原始 componentPropertyDefinitions
 *
 * Figma Property 對照表：
 *   Variant  (VARIANT): [從 API 取得的完整枚舉值列表]
 *   Size     (VARIANT): [從 API 取得的完整枚舉值列表]
 *   ...（每個 VARIANT property 都要列出）
 */
figma.connect(
  ComponentName,
  "https://www.figma.com/design/FILE_KEY/...?node-id=NODE_ID",
  {
    props: {
      // key 必須與 Figma 枚舉值完全一致（包含大小寫與空格）
      variant: figma.enum("Variant", {
        Primary: "default",       // ← Figma 值: "Primary"
        Secondary: "secondary",   // ← Figma 值: "Secondary"
        "Extra Large": "xl",      // ← Figma 值有空格時用引號
      }),
      // BOOLEAN type
      disabled: figma.boolean("Disabled"),
      // TEXT type
      children: figma.textContent("Label"),
    },
    example: ({ variant, children }) => (
      <ComponentName variant={variant}>{children}</ComponentName>
    ),
  }
);
```

---

## index.ts 統一匯出格式

```ts
export { Button, buttonVariants } from "./Button";
export type { ButtonProps } from "./Button";
```

---

## 元件生成 Checklist

生成元件前，AI Agent 必須確認：

- [ ] 已依照 `figma-implement-design` skill，使用 `get_design_context` 讀取 `componentPropertyDefinitions`（加 `depth: 3`）
- [ ] 已建立 **Props 對照表**：Figma Property → TypeScript prop
- [ ] 已建立 **Layout 結構表**：根節點與關鍵子節點的 layout.mode、children 順序、sizing
- [ ] 已建立 **視覺樣式表**：各 variant/state 的 fill → semantic token、stroke、radius、shadow、opacity、typography
- [ ] 三份對照表已附在 `.figma.tsx` 的 JSDoc 註解中
- [ ] 確認根節點 `layout.mode`：`row` → `flex`，`none` → `relative`（按鈕才能用 `absolute`）
- [ ] 確認 hover/focus/disabled 的視覺差異來自 State variant 的 fill diff，不得猜測

生成元件後，工程師必須確認：

- [ ] `.figma.tsx` 中每個 `figma.enum` 的 key 與 Figma API 回傳值**完全一致**
- [ ] Props 介面的 union type 只包含 Figma 有定義的值（code-only variant 需加註說明）
- [ ] 所有 variant 的視覺樣式正確（對照 Figma）
- [ ] 使用 Semantic CSS Variables，沒有 hardcode 顏色
- [ ] 測試覆蓋所有 variant 和互動狀態
- [ ] Storybook stories 涵蓋每個 Figma variant（名稱標註對應 Figma 屬性值）
- [ ] Figma node URL 正確（使用 `node-id=X-Y` 格式）
- [ ] `ref` 使用 `forwardRef` 正確轉發
- [ ] 無 TypeScript 型別錯誤
- [ ] `npm test` 全部通過（unit + storybook）
