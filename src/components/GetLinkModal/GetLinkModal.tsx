import * as React from "react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// GetLinkModal
// Figma source: 联盟 — node 13453:11569
// https://www.figma.com/design/Jhj8GsFa5JhkfTM5HV6T9s/%E8%81%94%E7%9B%9F--Copy-?node-id=13453-11569
// ---------------------------------------------------------------------------

// ── Internal icons (inline SVG — no external icon package) ─────────────────

function IconClose({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 5L5 15M5 5l10 10"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function IconWarning({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="10" cy="10" fill="#F97316" r="9" />
      <path
        d="M10 6v5"
        stroke="#fff"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
      <circle cx="10" cy="13.5" fill="#fff" r="0.75" />
    </svg>
  );
}

function IconGift({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect height="5" rx="1" stroke="#717680" strokeWidth="1.2" width="12" x="2" y="6" />
      <path
        d="M8 6V14M3 9h10"
        stroke="#717680"
        strokeLinecap="round"
        strokeWidth="1.2"
      />
      <path
        d="M5.5 6C5.5 6 4 5.5 4 4C4 2.895 4.895 2 6 2C7 2 8 3.5 8 3.5"
        stroke="#717680"
        strokeLinecap="round"
        strokeWidth="1.2"
      />
      <path
        d="M10.5 6C10.5 6 12 5.5 12 4C12 2.895 11.105 2 10 2C9 2 8 3.5 8 3.5"
        stroke="#717680"
        strokeLinecap="round"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function IconChevronDown({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function IconHelp({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M6.5 6a1.5 1.5 0 0 1 3 0c0 1-1.5 1.5-1.5 2.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.2"
      />
      <circle cx="8" cy="11.5" fill="currentColor" r="0.75" />
    </svg>
  );
}

// ── Props ───────────────────────────────────────────────────────────────────

/** Tab options — maps directly to Figma horizontal tab variants */
export type GetLinkTab = "standard" | "advanced";

export interface GetLinkModalProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma: 商品圖片 (instance swap / content) */
  productImage?: string;
  /** Figma: 商品名稱 text content */
  productTitle?: string;
  /** Figma: 現價 text content (number, e.g. 1899) */
  price?: number;
  /** Figma: 原價 strikethrough text content */
  originalPrice?: number;
  /** Figma: 分潤比例 percentage (e.g. 15) */
  commissionRate?: number;
  /** Figma: 預估收益 amount (e.g. 99) */
  estimatedEarnings?: number;
  /** Figma: 短連結 URL text content */
  shareUrl?: string;
  /** Figma: Horizontal tabs — 標準 / 進階 */
  activeTab?: GetLinkTab;
  onTabChange?: (tab: GetLinkTab) => void;
  onCopy?: () => void;
  onClose?: () => void;
  // ── 進階頁籤專用 ──────────────────────────────────────────────────────────
  /** Sub_id1 下拉選單選項 */
  subId1Options?: { label: string; value: string }[];
  /** Sub_id1 目前選取值 */
  subId1Value?: string;
  /** Sub_id2 文字輸入值 */
  subId2?: string;
  /** Sub_id3 文字輸入值 */
  subId3?: string;
  /** Sub_id4 文字輸入值 */
  subId4?: string;
  onSubId1Change?: (value: string) => void;
  onSubId2Change?: (value: string) => void;
  onSubId3Change?: (value: string) => void;
  onSubId4Change?: (value: string) => void;
  /** 新增至連結 callback（進階頁籤） */
  onAddLink?: () => void;
}

// ── Component ───────────────────────────────────────────────────────────────

/**
 * GetLinkModal — 聯盟行銷「取得連結」對話框
 *
 * 顯示商品資訊、分潤比例與預估收益，並提供短連結一鍵複製功能。
 */
const GetLinkModal = React.forwardRef<HTMLDivElement, GetLinkModalProps>(
  (
    {
      productImage,
      productTitle = "伯希和PELLIOT 登山服硬核全防護硬殼外套",
      price = 1899,
      originalPrice = 2299,
      commissionRate = 15,
      estimatedEarnings = 99,
      shareUrl = "https://s.momoshop.com.tw/aik123",
      activeTab = "standard",
      onTabChange,
      onCopy,
      onClose,
      subId1Options = [],
      subId1Value = "",
      subId2 = "",
      subId3 = "",
      subId4 = "",
      onSubId1Change,
      onSubId2Change,
      onSubId3Change,
      onSubId4Change,
      onAddLink,
      className,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-white rounded-[12px] w-[480px] flex flex-col overflow-hidden shadow-lg",
          activeTab === "advanced" ? "h-[980px]" : "h-[585px]",
          className,
        )}
        {...props}
      >
        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="flex items-center h-[56px] pl-6 pr-4 border-b border-[#f3f4f6] shrink-0">
          <span className="flex-1 text-[16px] font-medium leading-6 text-[#343a40] truncate pr-2">
            取得連結
          </span>
          <button
            aria-label="關閉"
            className={cn(
              "flex items-center justify-center size-[24px] rounded-full shrink-0",
              "text-gray-600 hover:bg-gray-100 transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            )}
            onClick={onClose}
            type="button"
          >
            <IconClose />
          </button>
        </div>

        {/* ── Body ───────────────────────────────────────────────────────── */}
        <div className="flex flex-col flex-1 overflow-y-auto">

          {/* ── Section A: Tabs / Image / Product info (px 24px, pt 16px) ── */}
          <div className="flex flex-col items-center gap-3 px-6 pt-4">
            {/* Tabs */}
            <div
              aria-label="連結類型"
              className="flex gap-[2px] items-center self-start bg-gray-200 p-[2px] rounded-[4px]"
              role="tablist"
            >
              {(["standard", "advanced"] as const).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    aria-selected={isActive}
                    className={cn(
                      "w-[88px] py-2 px-4 rounded-[2px] text-[14px] leading-5 transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "bg-white text-gray-800 font-medium shadow-sm"
                        : "text-gray-600 hover:text-gray-800",
                    )}
                    onClick={() => onTabChange?.(tab)}
                    role="tab"
                    type="button"
                  >
                    {tab === "standard" ? "標準" : "進階"}
                  </button>
                );
              })}
            </div>

            {/* Product image */}
            <div className="relative size-[200px] rounded-[8px] overflow-hidden bg-gray-100 shrink-0">
              {productImage ? (
                <img
                  alt={productTitle}
                  className="size-full object-cover"
                  src={productImage}
                />
              ) : (
                <div className="size-full bg-gray-100" />
              )}
            </div>

            {/* Product info */}
            <div className="flex flex-col gap-1 w-full">
              <p className="text-[18px] font-medium leading-6 text-[#303030] whitespace-pre-wrap">
                {productTitle}
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-brand font-medium">
                  <span className="text-[16px] leading-7">$</span>
                  <span className="text-[26px] font-bold leading-8">
                    {price.toLocaleString()}
                  </span>
                </span>
                <span className="text-[14px] leading-[22px] text-gray-500 line-through">
                  ${originalPrice.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* ── Section B: Commission row + Warning ─────────────────────── */}
          {/* Figma: 14227:7066 — left:14px from modal, p-[10px], gap-[10px]  */}
          <div className="flex flex-col gap-[10px] px-[14px] pt-3">
            <div className="flex items-center justify-between w-full bg-brand-subtle px-2 py-[10px] rounded-[4px]">
              <div className="flex items-center gap-[4px] text-[14px] leading-5">
                <span className="text-gray-500">分潤比例:</span>
                <span className="font-semibold text-[#343a40]">
                  {commissionRate}%
                </span>
              </div>
              <div className="flex items-center gap-[4px]">
                <IconGift />
                <span className="text-[14px] leading-5 text-gray-500">
                  預估收益:
                </span>
                <span className="text-[14px] leading-5 font-semibold text-brand">
                  ${estimatedEarnings}
                </span>
              </div>
            </div>

            {/* Warning notice */}
            <div className="flex items-center gap-1 w-full">
              <IconWarning className="shrink-0" />
              <p className="text-[13px] leading-[18px] text-[#999]">
                分潤金額以後台最終結算報表為準
              </p>
            </div>
          </div>
        </div>

        {/* ── Advanced: Sub_id fields ────────────────────────────────────── */}
        {activeTab === "advanced" && (
          <div className="flex flex-col gap-5 px-6 pt-4">
            {/* Sub_id1 — dropdown */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1">
                <label className="text-[14px] leading-5 text-[#252b37]">
                  Sub_id1
                </label>
                <IconHelp className="text-[#a4a7ae]" />
              </div>
              <div className="relative w-full">
                <select
                  aria-label="Sub_id1"
                  className={cn(
                    "w-full appearance-none bg-white border border-[#d5d7da] rounded-[4px]",
                    "px-3 py-2 text-[14px] leading-5 text-[#a4a7ae]",
                    "focus:outline-none focus:ring-1 focus:ring-[#d5d7da]",
                    subId1Value ? "text-[#252b37]" : "text-[#a4a7ae]",
                  )}
                  onChange={(e) => onSubId1Change?.(e.target.value)}
                  value={subId1Value}
                >
                  <option disabled value="">
                    請選擇
                  </option>
                  {subId1Options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <IconChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#717680]" />
              </div>
            </div>

            {/* Sub_id2 */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] leading-5 text-[#252b37]">Sub_id2</label>
              <input
                className={cn(
                  "w-full bg-white border border-[#d5d7da] rounded-[4px]",
                  "px-3 py-2 text-[14px] leading-5 text-[#252b37]",
                  "placeholder:text-[#a4a7ae]",
                  "focus:outline-none focus:ring-1 focus:ring-[#d5d7da]",
                )}
                onChange={(e) => onSubId2Change?.(e.target.value)}
                placeholder="舉例說明：FB1（當有多個Facebook推廣管道）"
                type="text"
                value={subId2}
              />
            </div>

            {/* Sub_id3 */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] leading-5 text-[#252b37]">Sub_id3</label>
              <input
                className={cn(
                  "w-full bg-white border border-[#d5d7da] rounded-[4px]",
                  "px-3 py-2 text-[14px] leading-5 text-[#252b37]",
                  "placeholder:text-[#a4a7ae]",
                  "focus:outline-none focus:ring-1 focus:ring-[#d5d7da]",
                )}
                onChange={(e) => onSubId3Change?.(e.target.value)}
                placeholder="舉例說明：Instagram Feed"
                type="text"
                value={subId3}
              />
            </div>

            {/* Sub_id4 */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] leading-5 text-[#252b37]">Sub_id4</label>
              <input
                className={cn(
                  "w-full bg-white border border-[#d5d7da] rounded-[4px]",
                  "px-3 py-2 text-[14px] leading-5 text-[#252b37]",
                  "placeholder:text-[#a4a7ae]",
                  "focus:outline-none focus:ring-1 focus:ring-[#d5d7da]",
                )}
                onChange={(e) => onSubId4Change?.(e.target.value)}
                placeholder="舉例說明: 1111BirthdaySale"
                type="text"
                value={subId4}
              />
            </div>

            {/* 備註 */}
            <p className="text-[12px] leading-[18px] text-[#717680] whitespace-pre-wrap">
              {`備註:\n您可以添加更多的辨識参數(Sub_id)，以標記或區分您的推廣連結點擊「新增至連結」按鈕，辨識参數將自動嵌入推廣連結中。僅允許輸入英文字母與數字(a-z,A-Z,0-9)。`}
            </p>
          </div>
        )}

        {/* ── Footer ─────────────────────────────────────────────────────── */}
        {activeTab === "standard" ? (
          /* Standard footer: URL + 複製連結 */
          <div className="flex flex-col gap-2 px-6 pt-2 pb-5 shrink-0">
            <p className="text-[14px] font-medium leading-5 text-gray-800">
              請複製短連結進行分享
            </p>
            <div className="flex items-center gap-2 w-full">
              <div className="flex-1 min-w-0 bg-gray-100 rounded-[4px] px-3 py-[10px]">
                <p className="text-[14px] leading-5 text-gray-500 truncate">
                  {shareUrl}
                </p>
              </div>
              {/* Copy button — Figma: Pink/600 #DD2590 */}
              <button
                className={cn(
                  "shrink-0 h-[40px] px-[12px] rounded-[4px]",
                  "bg-affiliate-cta text-white text-[14px] leading-5",
                  "hover:opacity-90 active:opacity-80 transition-opacity",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                )}
                onClick={onCopy}
                type="button"
              >
                複製連結
              </button>
            </div>
          </div>
        ) : (
          /* Advanced footer: 新增至連結 */
          <div className="flex justify-end px-6 pt-2 pb-5 shrink-0">
            <button
              className={cn(
                "h-[40px] px-[12px] rounded-[4px]",
                "bg-affiliate-cta text-white text-[14px] leading-5",
                "hover:opacity-90 active:opacity-80 transition-opacity",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
              onClick={onAddLink}
              type="button"
            >
              新增至連結
            </button>
          </div>
        )}
      </div>
    );
  },
);

GetLinkModal.displayName = "GetLinkModal";

export { GetLinkModal };
