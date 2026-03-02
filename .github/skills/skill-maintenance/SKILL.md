---
name: "skill-maintenance"
description: "定義如何在 session 中維護、補充、修正 skills 和全域 instructions。當使用者指出 Agent 行為有誤、提出改善建議，或 Agent 自行發現 skills/instructions 有缺口時觸發。適用於任何 AI Agent。"
---

# Skill Maintenance

## 概覽

此 skill 定義「如何在工作 session 中即時更新 skills 與全域 instructions」的流程。  
目的是讓每次發現的規則缺口或錯誤，都能立即且正確地回寫到正確位置，避免下次 session 重複犯相同錯誤。

---

## 觸發條件

以下任一情況發生時，應立即執行本 skill：

- 使用者指出 Agent 產出了不符合規範的程式碼（例如：加入非 Figma 來源的 prop）
- 使用者詢問「這在 skills 有定義嗎？」且答案為否
- Agent 在執行過程中意識到某個決策沒有對應規則可依循
- 使用者要求「整理並補充到 skills/instructions」

---

## 歸屬判斷

收到一條需要記錄的規則時，先判斷放哪個檔案：

| 規則性質 | 放哪裡 |
|---|---|
| 全域工作流程原則（適用所有元件生成任務） | 全域 instructions 檔（本 repo 為 `.github/copilot-instructions.md`） |
| 特定 skill 的操作細節、決策規則 | 對應 skill 的 `SKILL.md` |
| 涵蓋新的獨立主題（與既有 skill 無關） | 建立新的 `skills/{name}/SKILL.md` |

> **注意**：全域 instructions 檔的路徑因環境而異，例如：  
> - `.github/copilot-instructions.md` — GitHub Copilot  
> - `AGENTS.md` — OpenAI Codex  
> - `.cursor/rules` — Cursor  
> - `CLAUDE.md` — Claude Code  
> - `GEMINI.md` — Gemini CLI  
>
> 請對應到當前 agent 實際讀取的全域指令檔。

**判斷方式：**  
「如果不在這個 skill context 下，這條規則還適用嗎？」  
→ 是 → 全域 instructions 檔  
→ 否 → 對應 skill 的 `SKILL.md`

---

## 執行步驟

### Step 1：確認問題根本原因

先釐清是哪個環節出錯：

- 規則根本不存在 → 新增
- 規則存在但描述不夠明確 → 強化現有規則
- 規則放在錯誤位置（例如放在 instructions 但只適用某個 skill）→ 搬移

### Step 2：定位目標檔案

```
.github/
  copilot-instructions.md          ← 全域規則
  skills/
    figma-implement-design/SKILL.md
    figma/SKILL.md
    skill-maintenance/SKILL.md     ← 本檔案
```

### Step 3：撰寫規則

規則撰寫原則：

- **具體可執行**：不寫「注意 XX」，寫「遇到 XX 時，執行 YY」
- **反例輔助**：加入 ✅ / ❌ 範例，讓邊界更清晰
- **最小化**：只寫需要記住的部分，不重複已有規則
- **Agent 無關**：規則描述不依賴特定 AI 工具的語法，保持通用

### Step 4：更新檔案

直接編輯目標檔案，不需要使用者確認（除非變更影響範圍很大）。  
完成後簡短告知使用者「已更新 `{檔案路徑}`，新增規則：{一句話摘要}」。

---

## 範例

### 範例 1：發現 prop 來源規則缺口

**觸發**：Agent 加入了 `orientation` prop，但 Figma 沒有定義此 property。

**分析**：
- 根本原因：`figma-implement-design/SKILL.md` 沒有說明「prop 只能來自 Figma」
- 歸屬：`figma-implement-design/SKILL.md`（Figma 實作細節）+ 全域 instructions（全域提醒）

**執行**：
1. 在 `figma-implement-design/SKILL.md` 新增「Figma Property → React Prop Decision Rules」章節
2. 在全域 instructions 小提示區加入：「Props 只能來自 Figma…」

---

### 範例 2：發現 stories 不應包含非 Figma 來源的 story

**觸發**：使用者要求移除 `Vertical` story，因為 Figma 沒有垂直版本。

**分析**：
- 根本原因：instructions 沒有說明 stories 的涵蓋範圍只限 Figma variant
- 歸屬：全域 instructions（產出規格的一部分）

**執行**：
在全域 instructions 的「小提示與限制」中新增：「stories 只覆蓋 Figma 來源的 variant…」
