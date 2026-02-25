# Design Token 命名規範 — 設計師指南

> 本文件適用於在 Figma 中建立與維護 Variables 的設計師。
> 遵守此規範是讓設計稿與程式碼自動同步的**前提條件**。

---

## 為什麼要遵守命名規範？

Figma Variables → Tokens Studio → Style Dictionary → Tailwind / CSS Variables

這條管道是**完全自動化**的。程式碼端不需要手動對應顏色，只要設計師的命名符合規範，工程師那邊就會自動產出對應的 CSS。

**反之**，如果命名不一致，CI 會失敗，合併會被阻擋，工程師會需要手動修復。

---

## 三層架構總覽

```
Primitive（原始值）
  └─ Semantic（語意引用 Primitive，支援 Light/Dark 切換）
       └─ Component（元件專用，引用 Semantic）
```

---

## 第一層：Primitive

### 用途
定義設計系統中所有**原始的值**，不帶任何使用語意。

### Figma 設定
- 在 Variables 面板建立 Collection，命名為 **`Primitive`**
- 每個 Group 對應一個色系或類別

### 命名格式
```
{類別}/{名稱}/{級距}
```

### 顏色範例
```
color/neutral/50
color/neutral/100
color/neutral/200
color/neutral/300
color/neutral/400
color/neutral/500
color/neutral/600
color/neutral/700
color/neutral/800
color/neutral/900
color/neutral/950

color/red/50  → #FFF1F2
color/red/100 → #FFE4E6
color/red/500 → #EF4444
color/red/900 → #881337

color/blue/50  → #EFF6FF
color/blue/500 → #3B82F6
color/blue/600 → #2563EB
color/blue/950 → #172554

（其他色系同上：green / yellow / orange / purple / pink / rose / sky / teal / cyan / indigo / violet / amber / emerald / lime / slate / zinc / stone）
```

### 間距 / 尺寸範例
```
spacing/0   → 0px
spacing/1   → 4px
spacing/2   → 8px
spacing/3   → 12px
spacing/4   → 16px
spacing/5   → 20px
spacing/6   → 24px
spacing/8   → 32px
spacing/10  → 40px
spacing/12  → 48px
spacing/16  → 64px
```

### 圓角範例
```
radius/none   → 0px
radius/sm     → 4px
radius/md     → 6px
radius/lg     → 8px
radius/xl     → 12px
radius/2xl    → 16px
radius/full   → 9999px
```

### 字型大小範例
```
font-size/xs   → 12px
font-size/sm   → 14px
font-size/md   → 16px
font-size/lg   → 18px
font-size/xl   → 20px
font-size/2xl  → 24px
font-size/3xl  → 30px
font-size/4xl  → 36px
font-size/5xl  → 48px
```

### ❌ 禁止的命名方式
```
❌ blue-600         （缺少層級前綴，應為 color/blue/600）
❌ primary-color    （這是語意，不是 Primitive）
❌ btn-bg           （這是元件，不是 Primitive）
❌ #2563EB          （不要用十六進位值當名稱）
```

---

## 第二層：Semantic

### 用途
**賦予用途語意**，並在 Light / Dark Mode 之間切換引用目標。
不存放實際色值，只引用 Primitive 的 token。

### Figma 設定
- 在 Variables 面板建立 Collection，命名為 **`Semantic`**
- 必須啟用 **Mode**（Light / Dark）
- 所有值都用「引用」（alias），不要直接輸入 hex 值

### 命名格式
```
{類別}/{名稱}
```

### 顏色範例

| Token 名稱 | Light Mode 引用 | Dark Mode 引用 |
|-----------|----------------|---------------|
| `color/background` | `color/neutral/50` | `color/neutral/950` |
| `color/foreground` | `color/neutral/900` | `color/neutral/50` |
| `color/primary` | `color/blue/600` | `color/blue/500` |
| `color/primary-foreground` | `color/neutral/50` | `color/neutral/50` |
| `color/secondary` | `color/neutral/100` | `color/neutral/800` |
| `color/secondary-foreground` | `color/neutral/900` | `color/neutral/100` |
| `color/muted` | `color/neutral/100` | `color/neutral/800` |
| `color/muted-foreground` | `color/neutral/500` | `color/neutral/400` |
| `color/accent` | `color/neutral/100` | `color/neutral/800` |
| `color/accent-foreground` | `color/neutral/900` | `color/neutral/100` |
| `color/destructive` | `color/red/500` | `color/red/400` |
| `color/destructive-foreground` | `color/neutral/50` | `color/neutral/50` |
| `color/border` | `color/neutral/200` | `color/neutral/800` |
| `color/input` | `color/neutral/200` | `color/neutral/800` |
| `color/ring` | `color/blue/600` | `color/blue/500` |
| `color/card` | `color/neutral/50` | `color/neutral/900` |
| `color/card-foreground` | `color/neutral/900` | `color/neutral/50` |
| `color/popover` | `color/neutral/50` | `color/neutral/900` |
| `color/popover-foreground` | `color/neutral/900` | `color/neutral/50` |

### ❌ 禁止的命名方式
```
❌ bg                 （太短，語意不明確）
❌ color/blue-bg      （不要把 Primitive 名稱帶進 Semantic）
❌ color/button-bg    （這是元件層，不是 Semantic 層）
❌ 直接輸入 #FFFFFF    （必須引用 Primitive，不要輸入 hex 值）
```

---

## 第三層：Component

### 用途
給**特定元件**使用的 token。當你需要單獨調整某個元件的視覺，且不想影響其他共用相同 Semantic token 的地方時使用。

**注意**：不是每個元件都需要 Component token，只有視覺規格與 Semantic 有明確差異時才建立。

### Figma 設定
- 在 Variables 面板建立 Collection，命名為 **`Component`**
- 所有值引用 Semantic（不直接引用 Primitive）

### 命名格式
```
{元件名稱}/{屬性}/{狀態（選填）}
```

### 範例

**Button**
```
button/bg/default         → {color/primary}
button/bg/hover           → {color/primary}（透過 opacity 或深一階的 Primitive 處理）
button/bg/disabled        → {color/muted}
button/text/default       → {color/primary-foreground}
button/text/disabled      → {color/muted-foreground}
button/border/default     → transparent
button/border/outline     → {color/border}
```

**Input**
```
input/bg                  → {color/background}
input/border/default      → {color/input}
input/border/focus        → {color/ring}
input/border/error        → {color/destructive}
input/text                → {color/foreground}
input/placeholder         → {color/muted-foreground}
```

**Card**
```
card/bg                   → {color/card}
card/text                 → {color/card-foreground}
card/border               → {color/border}
```

### ❌ 禁止的命名方式
```
❌ btn-bg                 （用全名 button，且缺少狀態）
❌ button/background      （屬性用 bg，保持簡短一致）
❌ button/bg/#2563EB      （不要直接輸入色值）
❌ button/bg/norm         （狀態名稱用 default，而不是自創縮寫）
```

---

## 通用命名規則

| 規則 | 正確 | 錯誤 |
|------|------|------|
| 全部小寫 | `color/primary` | `Color/Primary` |
| 以 `/` 分層 | `color/neutral/500` | `color-neutral-500` |
| 英文、不用縮寫（除非已列於下方） | `background` | `bg` ✅（例外） |
| 狀態用全名 | `default` `hover` `focus` `disabled` `error` | `norm` `hvr` `err` |
| 數字級距統一格式 | `neutral/500` | `neutral/5` `neutral/mid` |

### 允許的縮寫對照表
| 縮寫 | 完整義 |
|------|--------|
| `bg` | background |
| `sm` `md` `lg` `xl` | small / medium / large / extra-large |
| `xs` | extra-small |
| `2xl` `3xl` ... | 尺寸倍數 |

---

## 如何在 Figma 中建立三層 Variables

1. 開啟 Figma 檔案 → 右側面板點選 **Local variables**
2. 點選 **+** 新增 Collection → 依序建立 `Primitive`、`Semantic`、`Component`
3. 在 `Semantic` Collection 中點選 **Edit modes** → 新增 `Light` 和 `Dark` 兩個 Mode
4. 建立 Semantic variable 時，點選值欄位旁的 **鏈結圖示** → 選擇引用的 Primitive variable
5. 完成後透過 Tokens Studio 插件匯出為 `tokens.json`

---

## 常見錯誤 Q&A

**Q：我可以直接在 Semantic 輸入 hex 值嗎？**
不行。Semantic 必須引用 Primitive，這樣 Dark Mode 切換才能自動生效。

**Q：Component token 一定要建嗎？**
不一定。如果元件使用的顏色與 Semantic token 完全一致，可以直接引用 Semantic。只有需要覆寫時才建立 Component token。

**Q：我改了 Primitive 的名稱會怎樣？**
會觸發 **Breaking Change Detection**，CI 會發出警告並列出受影響的元件範圍。請先與工程師確認影響再進行。

**Q：我想新增一個新的色系怎麼做？**
先在 Primitive 建立完整色階（50 到 950），再在 Semantic 中建立對應的語意引用，最後視需要在 Component 建立元件專用 token。

---

## 版本紀錄

| 日期 | 版本 | 說明 |
|------|------|------|
| 2026-02-23 | v1.0 | 初始版本 |
