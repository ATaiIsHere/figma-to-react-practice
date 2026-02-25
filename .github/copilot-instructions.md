# 使用者設定
使用中文回答，並且保持簡潔明確。

執行優先權（新增規則，適用於 Copilot Agent）：

- 預設策略：當使用者明確指示「你能執行就執行」或同義句時，Agent 應優先嘗試直接執行使用者的請求行為（例如呼叫 MCP、啟動本機進程、或執行終端命令）。
- 需先詢問的情況：只有當操作會使用或新增敏感憑證（例如 PAT / 私密金鑰）、會開啟瀏覽器進行 OAuth、會修改或覆寫 repository 檔案、或會造成不可逆的外部影響時，Agent 才在執行前再次徵求明確確認。
- 錯誤處理：若執行失敗且可安全重試，Agent 自動重試一次；若仍失敗，回報失敗原因並列出建議修復步驟，然後請使用者提供必要授權或憑證。
- 回報規則：每次執行前發出一行預告（說明要做什麼和預期結果）；執行後回報成功/失敗與下一步建議。

範例：使用者說「可以執行」→ Agent 直接執行 MCP `get_design_context` 並解析結果；遇到授權錯誤時再請使用者登入。


# Copilot 元件生成指南（以 Figma URL 為輸入，精簡版）

目的：提供一個精簡、可執行的工作流程，讓 Copilot Agent 根據使用者提供的 Figma URL 分析並產生可交付的 React 四件套（Component.tsx、*.figma.tsx、*.test.tsx、*.stories.tsx）。

概覽（對應 DEV-FLOW-v2 的元件生成階段）：
- 使用者提供 Figma URL → Copilot Agent 以 `figma` / `figma-implement-design` skill 取回設計上下文。
- Agent 分析文件、辨識需要生成的 component 集合並回報給使用者。
- 使用者選擇要生成的 component（全部或部分）→ Agent 產出四件套草稿 → 工程師 Review → PR 觸發 CI（Unit / A11Y / VRT）→ 設計師驗收。

前置條件：
- 使用者會提供 Figma 檔案或 component set 的 URL。
- repository 必要樣式與函式：`src/styles/globals.css`（semantic tokens）與 `@/lib/utils.ts` 的 `cn()`。

產出規格（四件套、位置與命名）：
- 路徑：`src/components/{ComponentName}/`
- 檔案：
  - `{ComponentName}.tsx`（named export，forwardRef，繼承對應原生元素的 HTML props）
  - `{ComponentName}.figma.tsx`（包含 Figma ↔ props 映射的 JSDoc 與 enum 映射）
  - `{ComponentName}.test.tsx`（Vitest + @testing-library/react，含渲染、snapshot、variant 類別、互動、disabled、ref、accessibility）
  - `{ComponentName}.stories.tsx`（Storybook，覆蓋每個 Figma variant）
  - `index.ts`（匯出 component 與 type）

樣式與設計 token：
- 使用 semantic CSS variables（`src/styles/globals.css` 中定義），不得 hardcode hex 值。
- 使用 Tailwind utility classes 與 `cva` 管理 variants；合併 class 請用 `cn()`。

簡化步驟清單（Agent 執行時順序）：
1. 使用者提供 Figma URL（檔案或 component set）。
2. Agent 分析可生成的 component 清單並展示 props/variants 摘要給使用者。
3. 使用者選擇：生成全部或特定 component。
4. Agent 生成對應的四件套草稿（`{Component}.tsx`、`{Component}.figma.tsx`、`{Component}.test.tsx`、`{Component}.stories.tsx`），載入合適的 skills 進行生成。
5. 本地執行測試（若可執行），建立 PR。CI 走 Unit/A11Y/VRT，經設計師驗收後合併。

小提示與限制：
- 若 Figma 回傳的顏色只為 raw hex，請將其對應到最接近的 semantic token（勿直接 hardcode）；若 repo 缺少 token 對映，請提出工程師確認。
- 若 component 需要 code-only variants（非 Figma 來源），在 `{ComponentName}.tsx` 的 cva 宣告旁明確標註為 code-only，且不得出現在 `.figma.tsx` 的 `figma.enum` 映射中。

建議互動範例：
- Agent: "我已分析該 Figma 檔案，找到 8 個 component（Button、Card、Header…）。要生成全部還是選擇？"
- 使用者: "先生成 Button 與 Card" → Agent 開始生成並回報生成進度與檔案路徑。

---
Generated: concise Figma→React component workflow — agent expects a Figma URL and will enumerate components to generate.

