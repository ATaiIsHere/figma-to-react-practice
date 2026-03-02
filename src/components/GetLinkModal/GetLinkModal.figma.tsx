/**
 * GetLinkModal — Figma ↔ Code mapping
 *
 * Figma file : 联盟--Copy-
 * File key   : Jhj8GsFa5JhkfTM5HV6T9s
 * Node       : 13453:11569  (取得連結 modal — 標準 tab)
 *              13453:11521  (取得連結 modal — 進階 tab)
 * Last synced: 2026-02-26
 *
 * ─── Figma property → prop mapping ───────────────────────────────────────
 *
 * Figma "Horizontal tabs" variant
 *   標準 active                → activeTab="standard"
 *   進階 active                → activeTab="advanced"
 *
 * Figma text content
 *   productTitle               → productTitle (text)
 *   price                      → price (number)
 *   originalPrice              → originalPrice (number)
 *   commissionRate             → commissionRate (number, %)
 *   estimatedEarnings          → estimatedEarnings (number)
 *   shareUrl                   → shareUrl (text)
 *
 * Figma instance swap
 *   商品圖片                    → productImage (string URL)
 *
 * ─── 進階 tab 專用 (Figma node 13453:11521) ───────────────────────────────
 *   Sub_id1 dropdown           → subId1Value / subId1Options
 *   Sub_id2 text input         → subId2
 *   Sub_id3 text input         → subId3
 *   Sub_id4 text input         → subId4
 *
 * ─── Code-only props (no Figma origin) ────────────────────────────────────
 *   onTabChange  // code-only — callback for tab switch
 *   onCopy       // code-only — callback for copy button
 *   onClose      // code-only — callback for close button
 *   onSubId1Change / onSubId2Change / onSubId3Change / onSubId4Change // code-only
 *   onAddLink    // code-only — callback for 新增至連結 button
 * ──────────────────────────────────────────────────────────────────────────
 */

import figma from "@figma/code-connect";
import { GetLinkModal } from "./GetLinkModal";

// ── 標準 tab node ───────────────────────────────────────────────────────────
figma.connect(
  GetLinkModal,
  "https://www.figma.com/design/Jhj8GsFa5JhkfTM5HV6T9s/%E8%81%94%E7%9B%9F--Copy-?node-id=13453-11569",
  {
    props: {
      activeTab: figma.enum("Tab", {
        標準: "standard",
        進階: "advanced",
      }),
      productTitle: figma.string("productTitle"),
      shareUrl: figma.string("shareUrl"),
    },
    example: ({ activeTab, productTitle, shareUrl }) => (
      <GetLinkModal
        activeTab={activeTab}
        productTitle={productTitle}
        shareUrl={shareUrl}
      />
    ),
  },
);

// ── 進階 tab node ───────────────────────────────────────────────────────────
figma.connect(
  GetLinkModal,
  "https://www.figma.com/design/Jhj8GsFa5JhkfTM5HV6T9s/%E8%81%94%E7%9B%9F--Copy-?node-id=13453-11521",
  {
    props: {
      productTitle: figma.string("productTitle"),
    },
    example: ({ productTitle }) => (
      <GetLinkModal
        activeTab="advanced"
        productTitle={productTitle}
        subId1Options={[]}
      />
    ),
  },
);
