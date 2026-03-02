# Agent Template — Figma → React Component 工作流程

此資料夾為通用模板，提供給夥伴的 repo 使用，讓 GitHub Copilot Agent（或其他 AI Agent）具備 Figma → React 四件套的生成能力。

---

## 結構

```
.github/
  copilot-instructions.md          ← 全域規則（Agent 每次對話都會讀取）
  skills/
    figma/SKILL.md                 ← Figma MCP 工具操作方式（通用）
    figma-implement-design/SKILL.md← Figma → Code 實作流程與規則（含佔位符）
    skill-maintenance/SKILL.md     ← 如何在 session 中更新 skills（通用）
```

---

## 快速開始（3 步驟）

### 步驟 1：複製整個 `.github/` 資料夾到目標 repo

```bash
cp -r docs/agent-template/.github /path/to/target-repo/
```

### 步驟 2：填入專案佔位符

搜尋 `{PROJECT_` 找到所有需要填入的位置：

| 佔位符 | 填入內容 | 範例 |
|---|---|---|
| `{PROJECT_COMPONENTS_DIR}` | components 資料夾路徑 | `src/components` |
| `{PROJECT_STYLES_PATH}` | 樣式/token 定義檔路徑 | `src/styles/globals.css` |
| `{PROJECT_CN_IMPORT}` | className 合併工具的 import 路徑 | `@/lib/utils.ts` |
| `{PROJECT_CN_FUNCTION}` | className 合併工具函式名稱 | `cn()` |
| `{PROJECT_STYLING_APPROACH}` | 樣式方案 | `Tailwind utility classes + cva` |
| `{PROJECT_TOKEN_SOURCE}` | token source of truth | `tailwind.config.ts` |
| `{PROJECT_TEST_FRAMEWORK}` | 測試框架 | `Vitest` |

### 步驟 3：確認 Figma MCP Server 已連線

在 VS Code 的 MCP 設定中加入：

```json
{
  "servers": {
    "figma": {
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```

連線後用 Figma URL 測試一次即可確認。

---

## 哪些是通用的、哪些需要調整

| 檔案 | 通用程度 | 需要調整的部分 |
|---|---|---|
| `copilot-instructions.md` | ⚠️ 需調整 | 所有 `{PROJECT_*}` 佔位符、測試框架、樣式方案 |
| `skills/figma/SKILL.md` | ✅ 完全通用 | 無需修改 |
| `skills/figma-implement-design/SKILL.md` | ⚠️ 需調整 | Color/Token Handling 的 `{PROJECT_TOKEN_SOURCE}` 和 `{PROJECT_STYLES_PATH}` |
| `skills/skill-maintenance/SKILL.md` | ✅ 完全通用 | 無需修改 |

---

## 注意事項

- **Figma 設計師必須配合**：若設計師沒有使用 Auto Layout + Variable，Agent 的輸出品質會受影響，可以參考 `docs/designer-guideline.md` 的規範。
- **`skill-maintenance` skill** 讓 Agent 能在 session 中自行發現規則缺口並更新 skills，是讓品質持續改善的關鍵。
- 若目標 repo 使用 Cursor，全域 instructions 改放在 `.cursor/rules`；若使用 Claude Code 則放在 `CLAUDE.md`，其餘 skills 路徑不變。
