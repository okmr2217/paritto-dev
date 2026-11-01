import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  ClipboardCheck,
  Library,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  FEATURED_PRODUCTS,
  type FeaturedProduct,
  type FeaturedProductSlug,
} from "@/lib/featured-products";
import { featuredFontVariables } from "./fonts";
import styles from "./featured-banners.module.css";

/**
 * LP・利用規約・プライバシーポリシーまで揃えて公開しているプロダクトのバナー。
 * コピーと見た目は各プロダクトの LP（HERO）に合わせている。
 *
 * `detailSlugs` には paritto.dev 上に詳細ページ（/products/[slug]）がある slug を渡す。
 * 含まれていれば「開発の記録」リンクを出す。
 */
export function FeaturedBanners({
  detailSlugs = [],
  className,
}: {
  detailSlugs?: readonly string[];
  className?: string;
}) {
  return (
    <div className={cn("grid gap-4", featuredFontVariables, className)}>
      {FEATURED_PRODUCTS.map((product) => {
        const Banner = BANNERS[product.slug];
        return (
          <Banner
            key={product.slug}
            product={product}
            detailHref={
              detailSlugs.includes(product.slug)
                ? `/products/${product.slug}`
                : undefined
            }
          />
        );
      })}
    </div>
  );
}

type BannerProps = {
  product: FeaturedProduct;
  detailHref?: string;
};

const BANNERS: Record<FeaturedProductSlug, (props: BannerProps) => ReactNode> = {
  zumi: ZumiBanner,
  clipnote: ClipnoteBanner,
  tukekan: TukekanBanner,
};

/* ─── 共通の枠 ─────────────────────────────────────────── */

function BannerShell({
  product,
  detailHref,
  themeClass,
  brand,
  children,
  visual,
  decoration,
}: BannerProps & {
  themeClass: string;
  brand: ReactNode;
  children: ReactNode;
  visual: ReactNode;
  decoration?: ReactNode;
}) {
  return (
    <article
      className={cn(
        styles.banner,
        themeClass,
        "grid md:grid-cols-[1.08fr_1fr]",
      )}
    >
      {decoration}

      <div className="flex flex-col gap-4 p-6 pb-5 md:p-8 md:pr-4">
        <div className="flex items-center justify-between gap-3">
          {brand}
        </div>

        {children}

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
          {/* カード全体を LP へのリンクにする（after で全面を覆う） */}
          <a
            href={product.lpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              styles.primaryLink,
              "after:absolute after:inset-0 after:z-[2] after:content-['']",
            )}
          >
            <span className={styles.cta}>
              {product.name} を見る
              <ArrowUpRight className={cn(styles.ctaArrow, "size-4")} aria-hidden />
            </span>
            <span className="sr-only">（{product.name} の公式サイトを新しいタブで開く）</span>
          </a>
          {detailHref && (
            <Link
              href={detailHref}
              className={cn(
                styles.softText,
                "relative z-[3] text-xs font-medium underline-offset-4 hover:underline",
              )}
            >
              開発の記録 →
            </Link>
          )}
        </div>
      </div>

      <div className={styles.visual} aria-hidden>
        <div className={cn(styles.visualInner, "px-6 md:pt-8 md:pr-8 md:pl-2")}>
          {visual}
        </div>
      </div>
    </article>
  );
}

/* ─── ZUMI ─────────────────────────────────────────────── */

function ZumiBanner(props: BannerProps) {
  return (
    <BannerShell
      {...props}
      themeClass={styles.zumi}
      decoration={<div className={styles.zumiBigStamp}>済</div>}
      brand={
        <span className="flex items-center gap-2.5">
          <span className={styles.zumiSeal}>済</span>
          <span className={cn(styles.zumiHeading, "text-lg tracking-[0.02em]")}>ZUMI</span>
        </span>
      }
      visual={<ZumiMock />}
    >
      <div className="space-y-3">
        <p className={styles.zumiEyebrow}>定期的な「やらなきゃ」の記録アプリ</p>
        <h3 className={cn(styles.zumiHeading, "text-[26px] leading-[1.35] md:text-[30px]")}>
          定期的な
          <br className="sm:hidden" />
          「やらなきゃ」を、
          <br />
          可視化しよう。
        </h3>
        <p className={cn(styles.softText, "max-w-[22rem] text-[13px] leading-[1.9]")}>
          毎日のことも、月イチのことも。
          <br />
          同じ場所で、「済」を押すだけ。
        </p>
      </div>
    </BannerShell>
  );
}

function ZumiMock() {
  return (
    <div
      className={cn(styles.surface, "rounded-[26px] p-4 shadow-[var(--b-shadow)]")}
      style={{ background: "var(--b-bg)" }}
    >
      <div className="text-center">
        <p className={cn(styles.softText, "text-[10px] font-medium")}>8月24日（月）</p>
        <p className={cn(styles.zumiHeading, "text-sm")}>今日</p>
      </div>

      <div className="mt-3 space-y-1.5">
        <div className={cn(styles.softText, "flex justify-between text-[10px] font-medium")}>
          <span>今日の進捗</span>
          <span>2 / 4</span>
        </div>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: "50%" }} />
        </div>
      </div>

      <p className={cn(styles.softText, "mt-4 mb-2 text-[10px] font-bold tracking-[0.07em]")}>今日</p>
      <div className="space-y-2">
        <ZumiRow icon={<IconTrash />} name="ゴミ出し（可燃）" sub="火・金" done />
        <ZumiRow icon={<IconProtein />} name="プロテイン" sub="毎日" done animated />
      </div>

      <p className={cn(styles.warnText, "mt-4 mb-2 text-[10px] font-bold tracking-[0.07em]")}>
        そろそろ
      </p>
      <div className="space-y-2">
        <ZumiRow icon={<IconBath />} name="お風呂" sub="最後から2日" warn />
        <ZumiRow icon={<IconBook />} name="英語学習" sub="あと1回・日曜まで" />
      </div>
    </div>
  );
}

function ZumiRow({
  icon,
  name,
  sub,
  done = false,
  animated = false,
  warn = false,
}: {
  icon: ReactNode;
  name: string;
  sub: string;
  done?: boolean;
  animated?: boolean;
  warn?: boolean;
}) {
  return (
    <div className={cn(styles.surface, "flex items-center gap-2.5 rounded-[14px] p-2.5")}>
      <div className={cn(styles.sunken, "flex size-8 shrink-0 items-center justify-center rounded-[10px]")}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12.5px] font-bold">{name}</p>
        {warn ? (
          <span className={styles.warnBadge}>{sub}</span>
        ) : (
          <p className={cn(styles.softText, "text-[10px]")}>{sub}</p>
        )}
      </div>
      {done ? (
        <div className={cn(styles.hanko, animated && styles.hankoAnimated)}>済</div>
      ) : (
        <div className={styles.tapEmpty} />
      )}
    </div>
  );
}

// ZUMI の LP（apps/web/app/lp-icons.tsx）と同じアイコン
function IconTrash() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path
        d="M4 7h16M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m-9 0l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconProtein() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <rect x={4} y={10} width={16} height={7} rx={3.5} transform="rotate(-30 12 13)" stroke="currentColor" strokeWidth={1.6} />
      <path d="M9 8.5l6 9" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  );
}

function IconBath() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path
        d="M4 12h16v2a5 5 0 01-5 5H9a5 5 0 01-5-5v-2z"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M4 12V9a2 2 0 012-2M8 5.5a1.5 1.5 0 013 0V7" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
      <path d="M3 19h18" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  );
}

function IconBook() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path d="M4 5.5A2.5 2.5 0 016.5 3H12v17H6.5A2.5 2.5 0 004 17.5v-12z" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
      <path d="M20 5.5A2.5 2.5 0 0017.5 3H12v17h5.5A2.5 2.5 0 0020 17.5v-12z" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Clipnote ─────────────────────────────────────────── */

function ClipnoteBanner(props: BannerProps) {
  return (
    <BannerShell
      {...props}
      themeClass={styles.clipnote}
      brand={
        <span className="flex items-center gap-2">
          <ClipnoteIcon />
          <span className={cn(styles.clipnoteWordmark, "text-xl")}>
            Clip<span className={styles.accentText}>note</span>
          </span>
        </span>
      }
      visual={<ClipnoteMock />}
    >
      <div className="space-y-3">
        <h3 className={cn(styles.clipnoteHeading, "text-[28px] leading-[1.25] md:text-[34px]")}>
          AIとつながる、
          <br />
          メモ帳。
        </h3>
        <p className={cn(styles.accentText, "text-[13px] font-bold")}>
          「保存して」と言うだけで、そのまま残る。
        </p>
        <p className={cn(styles.softText, "max-w-[22rem] text-[13px] leading-[1.9]")}>
          ChatGPT や Claude とのやり取りを、その場でクリップに。HTML・Markdown・テキストをまとめて残して、あとから見返せます。
        </p>
      </div>
    </BannerShell>
  );
}

// Clipnote のアプリアイコン（clipnote/apps/web/src/app/icon.svg）
function ClipnoteIcon() {
  return (
    <svg width={28} height={28} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <clipPath id="featured-clipnote-icon">
          <rect x="14" y="14" width="36" height="42" rx="4" />
        </clipPath>
      </defs>
      <g clipPath="url(#featured-clipnote-icon)">
        <rect x="14" y="14" width="36" height="42" fill="#2B2320" />
        <rect x="14" y="14" width="4" height="42" fill="#C1503A" />
      </g>
      <rect x="24" y="30" width="18" height="2.4" rx="1.2" fill="#E4C4B4" />
      <rect x="24" y="36" width="13" height="2.4" rx="1.2" fill="#E4C4B4" />
      <rect x="24" y="42" width="15" height="2.4" rx="1.2" fill="#E4C4B4" />
      <rect x="41" y="10" width="10" height="18" rx="5" fill="#C1503A" />
      <circle cx="46" cy="15" r="1.7" fill="#2B2320" />
    </svg>
  );
}

const CLIPNOTE_LIBRARY = [
  { format: "TXT", title: "京都旅行プラン", date: "8月28日" },
  { format: "MD", title: "定例会議事録", date: "8月26日" },
  { format: "HTML", title: "誕生日会の招待状ページ", date: "8月24日" },
];

function ClipnoteMock() {
  return (
    <div className={cn(styles.surface, "rounded-[22px] p-3.5 shadow-[var(--b-shadow)]")}>
      <div className="flex flex-col items-center gap-1.5">
        <div
          className={cn(styles.line, "w-full rounded-2xl border p-3")}
          style={{ background: "var(--b-bg)" }}
        >
          <p className={cn(styles.softText, "mb-2 flex items-center gap-1.5 text-[10px] font-bold")}>
            <MessageSquare className="size-3.5" />
            AIとの会話
          </p>
          <p className={cn(styles.bubble, "ml-auto max-w-[88%] px-3 py-1.5 text-[11.5px] leading-[1.6]")}>
            さっき考えた京都旅行プラン、あとで見返せるように保存して
          </p>
        </div>

        <ArrowDown className={cn(styles.softText, "size-3.5 shrink-0")} />

        <div
          className={cn(styles.line, "flex w-full items-center gap-2.5 rounded-2xl border p-3")}
          style={{ background: "var(--b-bg)" }}
        >
          <div className={cn(styles.sunken, "flex size-8 shrink-0 items-center justify-center rounded-xl")}>
            <ClipboardCheck className={cn(styles.accentText, "size-4")} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-bold">京都旅行プラン</p>
            <p className={cn(styles.softText, "text-[10px]")}>Clipnoteに保存しました</p>
          </div>
        </div>

        <ArrowDown className={cn(styles.softText, "size-3.5 shrink-0")} />

        <div
          className={cn(styles.line, "w-full rounded-2xl border p-3")}
          style={{ background: "var(--b-bg)" }}
        >
          <p className={cn(styles.softText, "mb-2 flex items-center gap-1.5 text-[10px] font-bold")}>
            <Library className="size-3.5" />
            マイライブラリ
          </p>
          <div className="space-y-1.5">
            {CLIPNOTE_LIBRARY.map((item) => (
              <div
                key={item.title}
                className={cn(styles.sunken, "flex items-center gap-2 rounded-xl px-2.5 py-1.5")}
              >
                <span className={styles.formatBadge}>{item.format}</span>
                <span className="min-w-0 flex-1 truncate text-[11px] font-semibold">
                  {item.title}
                </span>
                <span className={cn(styles.softText, "shrink-0 text-[10px]")}>{item.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── ツケカン ─────────────────────────────────────────── */

function TukekanBanner(props: BannerProps) {
  return (
    <BannerShell
      {...props}
      themeClass={styles.tukekan}
      brand={
        <span className="flex items-center gap-1.5">
          <Image
            src="/featured/tukekan-icon.png"
            alt=""
            width={28}
            height={28}
            className="rounded-[7px]"
          />
          <span className={cn(styles.tukekanLogo, "text-xl")}>
            <span className={styles.tukekanOrange}>ツケ</span>カン
          </span>
        </span>
      }
      visual={<TukekanMock />}
    >
      <div className="space-y-3">
        <h3 className={cn(styles.tukekanHeading, "text-[26px] leading-[1.35] md:text-[30px]")}>
          友だちとの貸し借り、
          <br />
          ひとめでわかる。
        </h3>
        <p className={cn(styles.accentText, "text-[13px] font-bold")}>
          相手と金額を入れるだけ。残高は自動で出る。
        </p>
        <p className={cn(styles.softText, "max-w-[22rem] text-[13px] leading-[1.9]")}>
          立て替えや貸し借りを、相手ごとの残高と全体の差し引きでまとめて管理。記録するのはあなただけで、相手にアプリは要りません。
        </p>
      </div>
    </BannerShell>
  );
}

const TUKEKAN_PARTNERS = [
  { name: "健太", note: "2分前 · 飲み会", amount: "¥3,000", tone: "credit", highlight: true },
  { name: "翔太", note: "3日前 · ランチ", amount: "¥2,200", tone: "debt", highlight: false },
  { name: "拓海", note: "1週間前 · ライブのチケット", amount: "¥3,500", tone: "credit", highlight: false },
] as const;

function TukekanMock() {
  return (
    <div className={cn(styles.sunken, "space-y-2 rounded-[22px] p-3 shadow-[var(--b-shadow)]")}>
      <div className={cn(styles.surface, "rounded-2xl p-3.5")}>
        <p className={cn(styles.softText, "text-[10px]")}>差し引きで受け取ります</p>
        <p className={cn(styles.credit, "mt-0.5 text-[26px] leading-tight font-bold tabular-nums")}>
          ¥4,300
        </p>
        <div className={cn(styles.line, "mt-2.5 grid grid-cols-2 gap-3 border-t pt-2.5")}>
          <TukekanFigure label="貸している" amount="¥6,500" dot="bg-emerald-500" />
          <TukekanFigure label="借りている" amount="¥2,200" dot="bg-red-500" />
        </div>
      </div>

      {TUKEKAN_PARTNERS.map((p) => (
        <div
          key={p.name}
          className={cn(
            styles.surface,
            p.highlight && styles.highlightRow,
            "flex items-center gap-2 rounded-xl px-3.5 py-2.5",
          )}
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold">{p.name}</p>
            <p className={cn(styles.softText, "truncate text-[10px]")}>{p.note}</p>
          </div>
          <div className="shrink-0 text-right">
            <p
              className={cn(
                p.tone === "credit" ? styles.credit : styles.debt,
                "text-[9px] leading-none font-medium",
              )}
            >
              {p.tone === "credit" ? "貸している" : "借りている"}
            </p>
            <p
              className={cn(
                p.tone === "credit" ? styles.credit : styles.debt,
                "mt-1 text-[15px] leading-none font-bold tabular-nums",
              )}
            >
              {p.amount}
            </p>
          </div>
          <ChevronRight className={cn(styles.softText, "size-3.5 shrink-0")} />
        </div>
      ))}
    </div>
  );
}

function TukekanFigure({ label, amount, dot }: { label: string; amount: string; dot: string }) {
  return (
    <div>
      <p className={cn(styles.softText, "flex items-center gap-1.5 text-[10px]")}>
        <span className={cn("size-1.5 rounded-full", dot)} />
        {label}
      </p>
      <p className="mt-0.5 text-[13px] font-semibold tabular-nums">{amount}</p>
    </div>
  );
}
