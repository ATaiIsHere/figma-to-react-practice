# Copilot 元件生成指南（通用模板）

> **使用說明**：複製此檔案至你的 repo 的 `.github/copilot-instructions.md`，並依照 `{PROJECT_*}` 佔位符填入專案實際設定。
> 搜尋 `{PROJECT_` 可找到所有需要填入的位置。

---

## 使用者設定

<!-- 依需要調整，例如改成英文回答 -->
使用中文回答，並且保持簡潔明確。

---

## Copilot 元件生成指南（以 Figma URL 為輸入）

目的：提供一個可執行的工作流程，讓 Copilot Agent 根據使用者提供的 Figma URL 分析並產生可交付的 React 四件套（Component.tsx、*.figma.tsx、*.test.tsx、*.stories.tsx）。

概覽：
- 使用者提供 Figma URL → Copilot Agent 以 `figma` / `figma-implement-design` skill 取回設計上下文。
- Agent 分析文件、辨識需要生成的 component 集合並回報給使用者。
- 使用者選擇要生成的 component（全部或部分）→ Agent 產出四件套草稿 → 工程師 Review → PR 觸發 CI → 設計師驗收。

---

## 前置條件

- 使用者會提供 Figma 檔案或 component set 的 URL。
- repository 必要樣式與函式：
  - `{PROJECT_STYLES_PATH}`（例如 `src/styles/globals.css`）— semantic token 定義
  - `{PROJECT_CN_IMPORT}`（例如 `@/lib/utils.ts` 的 `cn()`）— class 合併工具函式

---

## 產出規格（四件套、位置與命名）

- 路徑：`{PROJECT_COMPONENTS_DIR}/{ComponentName}/`（例如 `src/components/{ComponentName}/`）
- 檔案：
  - `{ComponentName}.tsx`（named export，forwardRef，繼承對應原生元素的 HTML props）
  - `{ComponentName}.figma.tsx`（包含 Figma ↔ props 映射的 JSDoc 與 enum 映射）
  - `{ComponentName}.test.tsx`（`{PROJECT_TEST_FRAMEWORK}` + @testing-library/react，含渲染、snapshot、variant 類別、互動、disabled、ref、accessibility）
  - `{ComponentName}.stories.tsx`（Storybook，覆蓋每個 Figma variant）
  - `index.ts`（匯出 component 與 type）

---

## 樣式與設計 Token

- 使用 `{PROJECT_STYLING_APPROACH}`（例如 Tailwind utility classes + `cva` 管理 variants）
- Token source of truth：`{PROJECT_TOKEN_SOURCE}`（例如 `tailwind.config.ts`）
- 合併 class 請用 `{PROJECT_CN_FUNCTION}`（例如 `cn()`）
- **禁止** hardcode hex 值；必須對應 token；若缺少對應，請提出工程師確認

---

## 簡化步驟清單（Agent 執行時順序）

1. 使用者提供 Figma URL（檔案或 component set）。
2. Agent 分析可生成的 component 清單並展示 props/variants 摘要給使用者。
3. 使用者選擇：生成全部或特定 component。
4. Agent 生成對應的四件套草稿，載入合適的 skills 進行生成。
5. 本地執行測試（若可執行），建立 PR。CI 走 Unit/A11Y/VRT，經設計師驗收後合併。

---

## 限制與規則

- **Props 只能來自 Figma**：React component 的 props 只能對應到 Figma component set 上明確定義的 property（variant、boolean、text、instance swap）。不得因「也許有用」而自行加入非 Figma 來源的 prop。
- 若 component 需要 code-only variants（非 Figma 來源），在 `cva` 宣告旁明確標註 `// code-only`，且不得出現在 `.figma.tsx` 的 `figma.enum` 映射中。
- **stories 只覆蓋 Figma 來源的 variant**：每個 story 必須對應一個 Figma node 或 Figma variant。
- Figma property 若控制的是子元件數量或子元件 className，屬於呼叫端組合責任，不應轉為父元件 prop。
- 當 session 中發現 skills/instructions 缺口或錯誤規則，應立即用 `skill-maintenance` skill 更新對應檔案。

---

## 建議互動範例

- Agent: "我已分析該 Figma 檔案，找到 8 個 component（Button、Card、Header…）。要生成全部還是選擇？"
- 使用者: "先生成 Button 與 Card" → Agent 開始生成並回報生成進度與檔案路徑。
