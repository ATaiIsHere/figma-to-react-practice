# Token 匯出指南 — Tokens Studio

> 本文件說明如何使用 Tokens Studio 插件將 Figma Variables 匯出為 `tokens.json`，
> 以及如何設定 Git Sync 讓匯出自動推送到 GitHub Repo。

---

## 流程位置

```
Figma Variables  →  Tokens Studio 插件  →  tokens.json  →  GitHub Repo
```

---

## 第一步：安裝 Tokens Studio

1. 開啟 Figma → 右上角 **Plugins** → **Browse plugins**
2. 搜尋 **Tokens Studio for Figma**
3. 點選 **Install**

---

## 第二步：連結 Figma Variables

1. 開啟插件 → 左側選單點選 **Settings**
2. 找到 **Sync with Figma Variables** 區塊
3. 點選 **Import variables from Figma** → 選擇你要匯入的 Collections
   - ✅ Primitive
   - ✅ Semantic
   - ✅ Component
4. 匯入後，三層的 token 會出現在插件的左側 token 樹狀列表中

---

## 第三步：設定 Git Sync

這步讓 tokens.json 自動推送到 GitHub，觸發後續的 Style Dictionary 自動化流程。

### 3-1 產生 GitHub Personal Access Token

1. 到 [GitHub Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens)
2. 點選 **Generate new token (classic)**
3. 勾選權限：`repo`（完整 repo 存取）
4. 產生後複製 token

### 3-2 在 Tokens Studio 設定 Git Sync

1. 插件 → **Settings** → **Sync providers** → 點選 **+** 新增
2. 選擇 **GitHub**
3. 填入以下資訊：

| 欄位 | 說明 | 範例 |
|------|------|------|
| Name | 識別用名稱 | `base-ui tokens` |
| Personal Access Token | 上一步產生的 token | `ghp_xxxxxxxxxxxx` |
| Repository | `owner/repo-name` | `your-org/base-ui` |
| Default Branch | 預設分支 | `main` |
| File Path | tokens.json 存放路徑 | `tokens/tokens.json` |

4. 點選 **Save**

---

## 第四步：匯出 tokens.json

### 手動匯出
1. 插件首頁點選右上角 **⋯** → **Export tokens**
2. 或點選 **Push to GitHub** 直接同步

### tokens.json 的結構

匯出後的結構對應三層架構：

```json
{
  "primitive": {
    "color": {
      "neutral": {
        "50":  { "value": "#FAFAFA", "type": "color" },
        "100": { "value": "#F5F5F5", "type": "color" },
        "500": { "value": "#737373", "type": "color" },
        "900": { "value": "#171717", "type": "color" }
      },
      "blue": {
        "500": { "value": "#3B82F6", "type": "color" },
        "600": { "value": "#2563EB", "type": "color" }
      },
      "red": {
        "500": { "value": "#EF4444", "type": "color" }
      }
    },
    "spacing": {
      "1": { "value": "4",  "type": "spacing" },
      "2": { "value": "8",  "type": "spacing" },
      "4": { "value": "16", "type": "spacing" }
    },
    "radius": {
      "sm":   { "value": "4",    "type": "borderRadius" },
      "md":   { "value": "6",    "type": "borderRadius" },
      "lg":   { "value": "8",    "type": "borderRadius" },
      "full": { "value": "9999", "type": "borderRadius" }
    }
  },
  "semantic": {
    "color": {
      "background":          { "value": "{primitive.color.neutral.50}",  "type": "color" },
      "foreground":           { "value": "{primitive.color.neutral.900}", "type": "color" },
      "primary":              { "value": "{primitive.color.blue.600}",    "type": "color" },
      "primary-foreground":   { "value": "{primitive.color.neutral.50}",  "type": "color" },
      "destructive":          { "value": "{primitive.color.red.500}",     "type": "color" },
      "border":               { "value": "{primitive.color.neutral.200}", "type": "color" },
      "muted":                { "value": "{primitive.color.neutral.100}", "type": "color" },
      "muted-foreground":     { "value": "{primitive.color.neutral.500}", "type": "color" }
    }
  },
  "component": {
    "button": {
      "bg": {
        "default":  { "value": "{semantic.color.primary}",             "type": "color" },
        "disabled": { "value": "{semantic.color.muted}",               "type": "color" }
      },
      "text": {
        "default":  { "value": "{semantic.color.primary-foreground}",  "type": "color" },
        "disabled": { "value": "{semantic.color.muted-foreground}",    "type": "color" }
      }
    }
  }
}
```

注意：Semantic 和 Component 層使用 `{}` 語法引用上層 token，**不要直接寫 hex 值**。

---

## 第五步：驗證匯出結果

推送到 GitHub 後，確認以下幾點：

| 檢查項目 | 預期結果 |
|---------|---------|
| `tokens/tokens.json` 存在於 repo 中 | ✅ |
| Primitive 層有實際 hex 值 | ✅ |
| Semantic 層使用 `{primitive.xxx}` 引用語法 | ✅ |
| Component 層使用 `{semantic.xxx}` 引用語法 | ✅ |
| 沒有任何層直接寫死 hex 值（除了 Primitive） | ✅ |

---

## Dark Mode 匯出設定

Tokens Studio 支援匯出多個 Mode，Dark Mode token 會以一個獨立的檔案或 set 匯出：

```
tokens/
  tokens.json          ← 主要 token 檔（Light Mode）
  tokens.dark.json     ← Dark Mode 覆寫值（只需包含與 Light 不同的 Semantic token）
```

或使用單一檔案加上 `$themes` 設定，具體格式取決於 Style Dictionary 的讀取配置。

---

## 常見問題

**Q：我的插件看不到 Variables，怎麼辦？**
確認你使用的是 Tokens Studio Pro 版本（免費版不支援完整 Figma Variables 同步）。

**Q：Push 到 GitHub 失敗？**
- 確認 Personal Access Token 沒有過期
- 確認有 `repo` 權限
- 確認 Repository 欄位格式正確（`owner/repo`，不含 `https://github.com/`）

**Q：tokens.json 裡面 Semantic 的值是 hex 而不是引用，怎麼回事？**
這表示 Figma Variables 設定時直接輸入了色值，而不是用「引用」鏈結到 Primitive。
回到 Figma Variables → 找到對應的 Semantic variable → 點選值欄位旁的鏈結圖示改為引用。

**Q：每次設計師改 Figma 都要手動 Push 嗎？**
目前 Tokens Studio 需要手動觸發 Push。
自動化的做法是搭配 Figma Webhooks（流程圖的 `FW` 節點），偵測到 Variables 變更後自動通知，
但完整的 Webhooks 自動 Push 需要自行架設一個接收 webhook 的服務。
短期內，**設計師改完 Variables 後手動 Push** 是最直接的做法。

---

## 版本紀錄

| 日期 | 版本 | 說明 |
|------|------|------|
| 2026-02-23 | v1.0 | 初始版本 |
