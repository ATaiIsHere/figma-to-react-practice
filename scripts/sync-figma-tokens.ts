#!/usr/bin/env node
/**
 * sync-figma-tokens.ts
 *
 * Figma Variables REST API → tailwind.config.ts + src/styles/tokens.css
 *
 * 執行方式：
 *   FIGMA_API_KEY=xxx FIGMA_FILE_KEY=xxx npx tsx scripts/sync-figma-tokens.ts
 *
 * 環境變數（必填）：
 *   FIGMA_API_KEY   - Figma Personal Access Token
 *   FIGMA_FILE_KEY  - Figma 檔案 Key（URL 中 /design/<fileKey>/）
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ─── 型別定義 ───────────────────────────────────────────────────────────────

interface FigmaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

interface FigmaVariableAlias {
  type: "VARIABLE_ALIAS";
  id: string;
}

type FigmaVariableValue = FigmaColor | FigmaVariableAlias | number | string | boolean;

interface FigmaVariable {
  id: string;
  name: string;
  description: string;
  variableCollectionId: string;
  resolvedType: "COLOR" | "FLOAT" | "STRING" | "BOOLEAN";
  valuesByMode: Record<string, FigmaVariableValue>;
}

interface FigmaVariableCollection {
  id: string;
  name: string;
  modes: Array<{ modeId: string; name: string }>;
  defaultModeId: string;
  variables: string[];
}

interface FigmaVariablesResponse {
  status: number;
  error: boolean;
  meta: {
    variables: Record<string, FigmaVariable>;
    variableCollections: Record<string, FigmaVariableCollection>;
  };
}

// ─── 設定 ────────────────────────────────────────────────────────────────────

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const FIGMA_API_KEY = process.env.FIGMA_API_KEY;
const FIGMA_FILE_KEY = process.env.FIGMA_FILE_KEY;

const OUTPUT_CSS = path.join(ROOT, "src", "styles", "tokens.css");
const OUTPUT_TAILWIND = path.join(ROOT, "tailwind.config.ts");

// Collection 名稱對應（Figma 中的命名 → 程式碼內的識別）
const COLLECTION_MAP: Record<string, "primitive" | "semantic" | "component"> = {
  Primitive: "primitive",
  Semantic: "semantic",
  Component: "component",
};

// Semantic Mode 名稱對應
const MODE_LIGHT = ["Light", "light", "Mode 1", "Default"];
const MODE_DARK = ["Dark", "dark"];

// ─── 工具函式 ────────────────────────────────────────────────────────────────

function isFigmaColor(value: FigmaVariableValue): value is FigmaColor {
  return (
    typeof value === "object" &&
    value !== null &&
    !("type" in value) &&
    "r" in value
  );
}

function isVariableAlias(value: FigmaVariableValue): value is FigmaVariableAlias {
  return typeof value === "object" && value !== null && "type" in value && value.type === "VARIABLE_ALIAS";
}

/**
 * Figma RGBA (0–1) → CSS hex (#RRGGBB 或 #RRGGBBAA)
 */
function rgbaToHex({ r, g, b, a }: FigmaColor): string {
  const toHex = (n: number) =>
    Math.round(n * 255)
      .toString(16)
      .padStart(2, "0");
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  return a < 1 ? hex + toHex(a) : hex;
}

/**
 * Figma variable name → CSS custom property 名稱
 * e.g. "color/neutral/50" → "--color-neutral-50"
 *      "color/primary-foreground" → "--color-primary-foreground"
 */
function nameToCSSVar(name: string): string {
  return "--" + name.replace(/\//g, "-").replace(/\s+/g, "-").toLowerCase();
}

/**
 * 遞迴解析 alias，取得最終的實際值
 */
function resolveValue(
  valueOrAlias: FigmaVariableValue,
  variables: Record<string, FigmaVariable>,
  modeId: string,
  visited = new Set<string>()
): FigmaVariableValue {
  if (!isVariableAlias(valueOrAlias)) return valueOrAlias;

  const aliasId = valueOrAlias.id;
  if (visited.has(aliasId)) {
    console.warn(`⚠️  Circular alias detected: ${aliasId}`);
    return valueOrAlias;
  }
  visited.add(aliasId);

  const aliasVar = variables[aliasId];
  if (!aliasVar) {
    console.warn(`⚠️  Alias target not found: ${aliasId}`);
    return valueOrAlias;
  }

  // 先找對應 mode，找不到就用 defaultMode
  const aliasValue =
    aliasVar.valuesByMode[modeId] ??
    Object.values(aliasVar.valuesByMode)[0];

  return resolveValue(aliasValue, variables, modeId, visited);
}

// ─── 主流程 ──────────────────────────────────────────────────────────────────

async function fetchFigmaVariables(): Promise<FigmaVariablesResponse> {
  if (!FIGMA_API_KEY || !FIGMA_FILE_KEY) {
    throw new Error(
      "缺少環境變數：FIGMA_API_KEY 和 FIGMA_FILE_KEY 都是必填的\n" +
        "請參考 .env.example 設定"
    );
  }

  const url = `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/variables/local`;
  console.log(`🔍 Fetching Figma Variables from ${url}`);

  const res = await fetch(url, {
    headers: { "X-Figma-Token": FIGMA_API_KEY },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Figma API 錯誤 ${res.status}: ${text}`);
  }

  return res.json() as Promise<FigmaVariablesResponse>;
}

interface ProcessedTokens {
  primitive: Map<string, string>; // name → hex value
  semantic: {
    light: Map<string, string>; // name → hex value (resolved)
    dark: Map<string, string>;
  };
  component: {
    light: Map<string, string>;
    dark: Map<string, string>;
  };
}

function processVariables(data: FigmaVariablesResponse): ProcessedTokens {
  const { variables, variableCollections } = data.meta;

  const result: ProcessedTokens = {
    primitive: new Map(),
    semantic: { light: new Map(), dark: new Map() },
    component: { light: new Map(), dark: new Map() },
  };

  for (const collection of Object.values(variableCollections)) {
    const collectionType = COLLECTION_MAP[collection.name];
    if (!collectionType) {
      console.warn(`⚠️  Unknown collection: "${collection.name}", skipping`);
      continue;
    }

    // 識別 Light / Dark Mode ID
    const lightModeId =
      collection.modes.find((m) => MODE_LIGHT.includes(m.name))?.modeId ??
      collection.defaultModeId;
    const darkModeId =
      collection.modes.find((m) => MODE_DARK.includes(m.name))?.modeId;

    for (const varId of collection.variables) {
      const variable = variables[varId];
      if (!variable || variable.resolvedType !== "COLOR") continue;

      const name = variable.name;

      if (collectionType === "primitive") {
        // Primitive：只有一個 mode，直接取值
        const rawValue =
          variable.valuesByMode[lightModeId] ??
          Object.values(variable.valuesByMode)[0];
        const resolved = resolveValue(rawValue, variables, lightModeId);
        if (isFigmaColor(resolved)) {
          result.primitive.set(name, rgbaToHex(resolved));
        }
      } else {
        // Semantic / Component：處理 Light 和 Dark
        const targetMap =
          collectionType === "semantic" ? result.semantic : result.component;

        // Light
        const lightRaw = variable.valuesByMode[lightModeId];
        if (lightRaw !== undefined) {
          const lightResolved = resolveValue(lightRaw, variables, lightModeId);
          if (isFigmaColor(lightResolved)) {
            targetMap.light.set(name, rgbaToHex(lightResolved));
          }
        }

        // Dark
        if (darkModeId) {
          const darkRaw = variable.valuesByMode[darkModeId];
          if (darkRaw !== undefined) {
            const darkResolved = resolveValue(darkRaw, variables, darkModeId);
            if (isFigmaColor(darkResolved)) {
              targetMap.dark.set(name, rgbaToHex(darkResolved));
            }
          }
        }
      }
    }
  }

  console.log(
    `✅ Processed: ${result.primitive.size} primitive, ` +
      `${result.semantic.light.size} semantic (light), ` +
      `${result.semantic.dark.size} semantic (dark)`
  );

  return result;
}

/**
 * 產出 tokens.css
 *
 * :root   → Primitive + Semantic Light
 * .dark   → Semantic Dark（只輸出與 Light 不同的值）
 */
function generateCSS(tokens: ProcessedTokens): string {
  const lines: string[] = [
    "/* ============================================================",
    " * tokens.css",
    " * 此檔案由 scripts/sync-figma-tokens.ts 自動產生，請勿手動編輯",
    " * 來源：Figma Variables",
    " * ============================================================ */",
    "",
    ":root {",
  ];

  // Primitive tokens
  lines.push("  /* --- Primitive --- */");
  for (const [name, value] of tokens.primitive) {
    lines.push(`  ${nameToCSSVar(name)}: ${value};`);
  }

  // Semantic Light tokens
  lines.push("", "  /* --- Semantic (Light) --- */");
  for (const [name, value] of tokens.semantic.light) {
    lines.push(`  ${nameToCSSVar(name)}: ${value};`);
  }

  // Component Light tokens
  if (tokens.component.light.size > 0) {
    lines.push("", "  /* --- Component (Light) --- */");
    for (const [name, value] of tokens.component.light) {
      lines.push(`  ${nameToCSSVar(name)}: ${value};`);
    }
  }

  lines.push("}");

  // Dark mode overrides
  if (tokens.semantic.dark.size > 0) {
    lines.push("", ".dark {");
    lines.push("  /* --- Semantic (Dark) --- */");
    for (const [name, value] of tokens.semantic.dark) {
      // 只輸出與 Light 不同的值
      if (tokens.semantic.light.get(name) !== value) {
        lines.push(`  ${nameToCSSVar(name)}: ${value};`);
      }
    }

    if (tokens.component.dark.size > 0) {
      lines.push("", "  /* --- Component (Dark) --- */");
      for (const [name, value] of tokens.component.dark) {
        if (tokens.component.light.get(name) !== value) {
          lines.push(`  ${nameToCSSVar(name)}: ${value};`);
        }
      }
    }

    lines.push("}");
  }

  return lines.join("\n") + "\n";
}

/**
 * Figma variable name → Tailwind key path
 * e.g. "color/neutral/50" → ["colors", "neutral", "50"]
 *      "color/primary"     → ["colors", "primary", "DEFAULT"]
 *      "color/primary-foreground" → ["colors", "primary", "foreground"] （拆解 kebab-case）
 */
function nameToTailwindPath(name: string): string[] {
  const parts = name.split("/");
  const category = parts[0]; // e.g. "color"

  if (category === "color") {
    const rest = parts.slice(1); // e.g. ["neutral", "50"] or ["primary"]
    const tailwindKey = category + "s"; // color → colors
    return [tailwindKey, ...rest];
  }

  // spacing / radius / font-size 等暫時略過（只處理 color）
  return [];
}

/**
 * 設定巢狀物件的值（dot-path）
 */
function setNestedValue(
  obj: Record<string, unknown>,
  keys: string[],
  value: string
): void {
  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!(key in current) || typeof current[key] !== "object") {
      current[key] = {};
    }
    current = current[key] as Record<string, unknown>;
  }
  const lastKey = keys[keys.length - 1];
  // 如果已有巢狀物件，加入 DEFAULT
  if (typeof current[lastKey] === "object" && current[lastKey] !== null) {
    (current[lastKey] as Record<string, unknown>)["DEFAULT"] = value;
  } else {
    current[lastKey] = value;
  }
}

/**
 * 產出 tailwind.config.ts
 *
 * 使用 CSS Variables 作為值，讓 Tailwind 與 Dark Mode 解耦。
 */
function generateTailwindConfig(tokens: ProcessedTokens): string {
  // 建立 colors 物件（以 CSS variable 作為值）
  const colors: Record<string, unknown> = {};

  // Primitive colors（通常作為備用，e.g. neutral-50）
  for (const [name] of tokens.primitive) {
    const path = nameToTailwindPath(name);
    if (path.length === 0) continue;
    const cssVar = nameToCSSVar(name);
    setNestedValue(colors, path.slice(1), `var(${cssVar})`); // path[0] = "colors"
  }

  // Semantic colors（覆蓋同名 key）
  const semanticColors: Record<string, unknown> = {};
  for (const [name] of tokens.semantic.light) {
    const path = nameToTailwindPath(name);
    if (path.length === 0) continue;
    const cssVar = nameToCSSVar(name);
    setNestedValue(semanticColors, path.slice(1), `var(${cssVar})`);
  }

  // 序列化成格式化的 TS 物件字串
  function serialize(obj: Record<string, unknown>, indent = 2): string {
    const pad = " ".repeat(indent);
    const lines = Object.entries(obj).map(([k, v]) => {
      const key = /^[a-z0-9_-]+$/i.test(k) && !k.includes("-") ? k : `"${k}"`;
      if (typeof v === "object" && v !== null) {
        return `${pad}${key}: {\n${serialize(v as Record<string, unknown>, indent + 2)}\n${pad}}`;
      }
      return `${pad}${key}: "${v}"`;
    });
    return lines.join(",\n");
  }

  const primitiveColorStr = serialize(colors, 6);
  const semanticColorStr = serialize(semanticColors, 6);

  return `import type { Config } from "tailwindcss";

/** ============================================================
 * tailwind.config.ts
 * 此檔案由 scripts/sync-figma-tokens.ts 自動產生，請勿手動編輯
 * 來源：Figma Variables
 * ============================================================ */

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{ts,tsx}",
    "./stories/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Primitive colors — 完整色階，可直接使用 e.g. text-neutral-500 */
${primitiveColorStr},

        /* Semantic colors — 主題感知，支援 Dark Mode */
${semanticColorStr},
      },
    },
  },
  plugins: [],
};

export default config;
`;
}

// ─── Token Lint ──────────────────────────────────────────────────────────────

/**
 * 驗證 token 命名規範（對應流程圖的 TL 節點）
 * 回傳 errors 陣列，空陣列代表通過
 */
function lintTokens(
  data: FigmaVariablesResponse,
  tokens: ProcessedTokens
): string[] {
  const errors: string[] = [];

  // 1. 檢查 Semantic 是否有直接使用 hex 值（應該引用 Primitive）
  const { variables, variableCollections } = data.meta;
  for (const collection of Object.values(variableCollections)) {
    if (collection.name !== "Semantic" && collection.name !== "Component")
      continue;
    for (const varId of collection.variables) {
      const variable = variables[varId];
      if (!variable || variable.resolvedType !== "COLOR") continue;
      for (const [modeId, value] of Object.entries(variable.valuesByMode)) {
        if (isFigmaColor(value)) {
          errors.push(
            `[命名違規] ${collection.name}/${variable.name} (mode: ${modeId}) 直接使用 hex 值，應引用 Primitive token`
          );
        }
      }
    }
  }

  // 2. 檢查 Primitive 命名前綴
  for (const [name] of tokens.primitive) {
    if (!name.startsWith("color/") && !name.startsWith("spacing/") &&
        !name.startsWith("radius/") && !name.startsWith("font-size/")) {
      errors.push(
        `[命名違規] Primitive token "${name}" 缺少有效的類別前綴（color/, spacing/, radius/, font-size/）`
      );
    }
  }

  // 3. 孤兒 token 偵測：Primitive 有但 Semantic 沒有引用的 color
  const semanticValues = new Set([
    ...tokens.semantic.light.values(),
    ...tokens.semantic.dark.values(),
  ]);
  // （這只是計數提示，不阻擋 CI）
  const unusedCount = [...tokens.primitive.values()].filter(
    (v) => !semanticValues.has(v)
  ).length;
  if (unusedCount > 0) {
    console.warn(`⚠️  ${unusedCount} Primitive colors 未被 Semantic 引用`);
  }

  return errors;
}

// ─── Breaking Change Detection ───────────────────────────────────────────────

/**
 * 比對本次與上次的 token，找出被刪除或改名的 token（對應流程圖的 BCD 節點）
 */
async function detectBreakingChanges(
  tokens: ProcessedTokens
): Promise<string[]> {
  const snapshotPath = path.join(ROOT, "tokens", "snapshot.json");
  const warnings: string[] = [];

  try {
    const raw = await fs.readFile(snapshotPath, "utf-8");
    const prev: { semantic: string[]; component: string[] } = JSON.parse(raw);

    const currentSemanticNames = [...tokens.semantic.light.keys()];
    const currentComponentNames = [...tokens.component.light.keys()];

    // 找出被刪除的 Semantic token
    for (const name of prev.semantic) {
      if (!currentSemanticNames.includes(name)) {
        warnings.push(`[Breaking Change] Semantic token 已移除："${name}"`);
      }
    }
    // 找出被刪除的 Component token
    for (const name of prev.component) {
      if (!currentComponentNames.includes(name)) {
        warnings.push(`[Breaking Change] Component token 已移除："${name}"`);
      }
    }
  } catch {
    // 第一次執行，沒有 snapshot，直接跳過
    console.log("ℹ️  No previous snapshot found, skipping breaking change detection");
  }

  // 更新 snapshot
  await fs.mkdir(path.join(ROOT, "tokens"), { recursive: true });
  await fs.writeFile(
    snapshotPath,
    JSON.stringify(
      {
        semantic: [...tokens.semantic.light.keys()],
        component: [...tokens.component.light.keys()],
        updatedAt: new Date().toISOString(),
      },
      null,
      2
    )
  );

  return warnings;
}

// ─── 主函式 ──────────────────────────────────────────────────────────────────

async function main() {
  console.log("🚀 Starting Figma token sync...\n");

  // 1. 抓取 Figma Variables
  const data = await fetchFigmaVariables();

  // 2. 處理成結構化 tokens
  const tokens = processVariables(data);

  // 3. Token Lint
  console.log("\n🔍 Running token lint...");
  const lintErrors = lintTokens(data, tokens);
  if (lintErrors.length > 0) {
    console.error("\n❌ Token lint failed:");
    lintErrors.forEach((e) => console.error(`   ${e}`));
    process.exit(1);
  }
  console.log("✅ Token lint passed");

  // 4. Breaking Change Detection
  console.log("\n🔍 Checking for breaking changes...");
  const breakingWarnings = await detectBreakingChanges(tokens);
  if (breakingWarnings.length > 0) {
    console.warn("\n⚠️  Breaking changes detected:");
    breakingWarnings.forEach((w) => console.warn(`   ${w}`));
    // 警告不阻擋，但 CI 會在 PR comment 顯示
    console.warn('\n   設定環境變數 FAIL_ON_BREAKING=true 可讓 CI 失敗');
    if (process.env.FAIL_ON_BREAKING === "true") {
      process.exit(1);
    }
  } else {
    console.log("✅ No breaking changes");
  }

  // 5. 產出 CSS
  console.log("\n📝 Generating tokens.css...");
  await fs.mkdir(path.dirname(OUTPUT_CSS), { recursive: true });
  const css = generateCSS(tokens);
  await fs.writeFile(OUTPUT_CSS, css, "utf-8");
  console.log(`✅ Written: ${OUTPUT_CSS}`);

  // 6. 產出 tailwind.config.ts
  console.log("\n📝 Generating tailwind.config.ts...");
  const tailwindConfig = generateTailwindConfig(tokens);
  await fs.writeFile(OUTPUT_TAILWIND, tailwindConfig, "utf-8");
  console.log(`✅ Written: ${OUTPUT_TAILWIND}`);

  // 7. 輸出 summary
  console.log("\n🎉 Token sync complete!");
  console.log(`   Primitive: ${tokens.primitive.size} tokens`);
  console.log(`   Semantic Light: ${tokens.semantic.light.size} tokens`);
  console.log(`   Semantic Dark: ${tokens.semantic.dark.size} tokens`);
  console.log(`   Component Light: ${tokens.component.light.size} tokens`);
}

main().catch((err) => {
  console.error("\n💥 Fatal error:", err.message);
  process.exit(1);
});
