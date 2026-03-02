---
name: "figma-implement-design"
description: "Translate Figma nodes into production-ready code with 1:1 visual fidelity using the Figma MCP workflow (design context, screenshots, assets, and project-convention translation). Trigger when the user provides Figma URLs or node IDs, or asks to implement designs or components that must match Figma specs. Requires a working Figma MCP server connection."
---


# Implement Design

## Overview

This skill provides a structured workflow for translating Figma designs into production-ready code with pixel-perfect accuracy. It ensures consistent integration with the Figma MCP server, proper use of design tokens, and 1:1 visual parity with designs.

## Prerequisites

- Figma MCP server must be connected and accessible
- User must provide a Figma URL in the format: `https://figma.com/design/:fileKey/:fileName?node-id=1-2`
  - `:fileKey` is the file key
  - `1-2` is the node ID (the specific component or frame to implement)
- **OR** when using `figma-desktop` MCP: User can select a node directly in the Figma desktop app (no URL required)
- Project should have an established design system or component library (preferred)

## Required Workflow

**Follow these steps in order. Do not skip steps.**

### Step 0: Set up Figma MCP (if not already configured)

If any MCP call fails because Figma MCP is not connected, pause and inform the user to configure it:

1. **MCP server URL:** `https://mcp.figma.com/mcp`
2. **Authentication:** OAuth via Figma account (exact steps depend on the AI agent / MCP client being used)
3. After authentication, restart the agent session and continue from Step 1.

> Configuration steps differ per tool:
> - **GitHub Copilot / VS Code:** Add the MCP server via the MCP settings UI or `mcp.json`
> - **Cursor:** Add via Settings → MCP
> - **Other agents:** Refer to the agent's documentation for adding a remote MCP server

### Step 1: Get Node ID

#### Option A: Parse from Figma URL

URL format: `https://figma.com/design/:fileKey/:fileName?node-id=1-2`

- **File key:** `:fileKey` (the segment after `/design/`)
- **Node ID:** `1-2` (the value of the `node-id` query parameter)

**Note:** When using the local desktop MCP (`figma-desktop`), `fileKey` is not passed as a parameter. The server automatically uses the currently open file, so only `nodeId` is needed.

#### Option B: Use Current Selection from Figma Desktop App

Only works when the agent is configured with a local/desktop Figma MCP server.

### Step 2: Fetch Design Context

Run `get_design_context` with the extracted file key and node ID.

```
get_design_context(fileKey=":fileKey", nodeId="1-2")
```

This provides the structured data including layout properties, typography, color values, component structure, and spacing.

**If the response is too large or truncated:**

1. Run `get_metadata(fileKey=":fileKey", nodeId="1-2")` to get the high-level node map
2. Identify specific child nodes from the metadata
3. Fetch individual child nodes with `get_design_context(fileKey=":fileKey", nodeId=":childNodeId")`

### Step 3: Capture Visual Reference

Run `get_screenshot` with the same file key and node ID.

```
get_screenshot(fileKey=":fileKey", nodeId="1-2")
```

This screenshot serves as the source of truth for visual validation throughout implementation.

### Step 4: Download Required Assets

Download any assets (images, icons, SVGs) returned by the Figma MCP server.

- If the Figma MCP server returns a `localhost` source for an image or SVG, use that source directly
- DO NOT import or add new icon packages — all assets should come from the Figma payload
- DO NOT use or create placeholders if a `localhost` source is provided

### Step 5: Translate to Project Conventions

Translate the Figma output into the project's framework, styles, and conventions.

- Treat the Figma MCP output (typically React + Tailwind) as a design reference, not final code
- Replace utility classes with the project's preferred utilities or design system tokens
- Reuse existing components instead of duplicating functionality
- Use the project's color system, typography scale, and spacing tokens consistently
- Respect existing routing, state management, and data-fetch patterns

### Step 6: Achieve 1:1 Visual Parity

- Prioritize Figma fidelity to match designs exactly
- Follow the **Color / Token Handling Rules** below for all color values
- When conflicts arise between design system tokens and Figma specs, prefer design system tokens but adjust spacing or sizes minimally to match visuals
- Follow WCAG requirements for accessibility

### Step 7: Validate Against Figma

Before marking complete, validate the final UI against the Figma screenshot.

**Validation checklist:**

- [ ] Layout matches (spacing, alignment, sizing)
- [ ] Typography matches (font, size, weight, line height)
- [ ] Colors match exactly
- [ ] Interactive states work as designed (hover, active, disabled)
- [ ] Responsive behavior follows Figma constraints
- [ ] Assets render correctly
- [ ] Accessibility standards met

---

## Figma Property → React Prop Decision Rules

### Rule 1 — Props must originate from Figma

Only create a React prop if the value is explicitly defined as a **Figma component property** (variant, boolean, text, or instance swap) on the node itself.

- ✅ Figma `variant` property `Size=sm|md|lg` → `size` prop
- ✅ Figma boolean property `Disabled` → `disabled` prop
- ❌ Behavior inferred from outside the Figma file (e.g., `orientation`) → **do not add**

If a prop would be useful but has no Figma origin, mark it as `// code-only` in the CVA declaration and **omit it from `.figma.tsx`** entirely.

### Rule 2 — Layout/content configuration is caller's responsibility

A Figma property that controls **how many child items appear** or **how child items are sized** is not a prop on the parent component. It is a layout decision made by the consumer.

| Figma property | Maps to | Reason |
|---|---|---|
| `Size=sm/md/lg` on Button | `size` prop | Changes the component's own padding/height |
| `Variant=outline/filled` | `variant` prop | Changes the component's own visual style |
| `Slides=1/2/3` on Carousel | `className="basis-1/2"` at call site | Only changes child width ratio |
| `Columns=2/3/4` on Grid | `className="grid-cols-3"` at call site | Only changes layout structure |

### Rule 3 — Figma instance swap ≠ always a prop

An instance swap (e.g., swapping an icon) may be better expressed as React `children` or a typed slot prop rather than an enum, especially when the set of values is open-ended.

---

## Color / Token Handling Rules

`get_design_context` returns colors in two forms. Handle them differently:

### 1. Figma Variable applied → outputs `var(--token-name, #hex)`

```tsx
// MCP output example
text-[color:var(--gray-500,#6c757d)]
border-[var(--gray-100,#f3f4f6)]
```

**Handling:**
- Check `{PROJECT_TOKEN_SOURCE}` (e.g., `tailwind.config.ts` or `globals.css @theme`) for a matching token
- If found → use the utility class (e.g., `text-gray-500`)
- If not found → use the hex fallback (e.g., `text-[#6c757d]`)
- **Forbidden:** Do NOT manually add a CSS variable to `{PROJECT_STYLES_PATH}` just to map this token

### 2. No Variable applied → raw hex in output

```tsx
// MCP output example
text-[#303030]
bg-[#5e6999]
```

**Handling:**
- Use the hardcoded arbitrary value directly (e.g., `text-[#303030]`)
- **Forbidden:** Do NOT create a token or CSS variable to wrap this value

### Token source of truth

- Token source of truth: `{PROJECT_TOKEN_SOURCE}`
- Do not manually add CSS variables to `{PROJECT_STYLES_PATH}` for token mapping purposes

---

## Implementation Rules

### Component Organization

- Place UI components in `{PROJECT_COMPONENTS_DIR}`
- Follow the project's component naming conventions
- Avoid inline styles unless truly necessary for dynamic values

### Design System Integration

- ALWAYS use components from the project's design system when possible
- Map Figma design tokens to project design tokens
- When a matching component exists, extend it rather than creating a new one
- Document any new components added to the design system

### Code Quality

- Keep components composable and reusable
- Add TypeScript types for component props
- Include JSDoc comments for exported components

---

## Common Issues and Solutions

### Issue: Figma output is truncated

**Solution:** Use `get_metadata` to get the node structure, then fetch specific nodes individually with `get_design_context`.

### Issue: Design doesn't match after implementation

**Solution:** Compare side-by-side with the screenshot from Step 3. Check spacing, colors, and typography values.

### Issue: Assets not loading

**Solution:** Verify the Figma MCP server's assets endpoint is accessible. Use `localhost` URLs directly without modification.

### Issue: Design token values differ from Figma

**Solution:** When project tokens differ from Figma values, prefer project tokens for consistency but adjust spacing/sizing to maintain visual fidelity.

---

## Additional Resources

- [Figma MCP Server Documentation](https://developers.figma.com/docs/figma-mcp-server/)
- [Figma MCP Server Tools and Prompts](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/)
- [Figma Variables and Design Tokens](https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma)
