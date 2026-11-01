import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { prisma } from "@/lib/prisma";
import { STATUS_LABELS, STATUS_COLORS } from "@/lib/product-constants";
import { PostCard } from "@/components/post-card";
import { PROFILE_LINKS } from "@/lib/constants";
import { FEATURED_SLUGS } from "@/lib/featured-products";
import { FeaturedBanners } from "@/components/featured/featured-banners";

export const metadata: Metadata = {
  title: {
    absolute: "paritto.dev",
  },
  description:
    "Next.js を中心としたモダンな技術スタックで、個人開発のリアルな試行錯誤を発信する Web Developer Daichi の開発日記ブログです。",
};

const PROFILE_FACTS = [
  { label: "名前", value: "Daichi" },
  { label: "年齢", value: "19" },
  { label: "都市", value: "名古屋" },
  { label: "趣味", value: "都市地理、個人開発、チェス" },
];

export default async function Home() {
  const posts = getAllPosts();
  const recentPosts = posts.slice(0, 8);

  // 公開プロダクト（ZUMI / Clipnote / ツケカン）はバナーで出すので、
  // 「ほかの制作物」からは外す（lib/featured-products.ts）
  const otherProducts = await prisma.product.findMany({
    where: { isPublic: true, slug: { notIn: [...FEATURED_SLUGS] } },
    orderBy: { sortOrder: "asc" },
    take: 4,
    select: {
      slug: true,
      name: true,
      description: true,
      status: true,
      iconUrl: true,
      themeColor: true,
    },
  });

  const allProductsForMap = await prisma.product.findMany({
    where: { isPublic: true },
    select: { slug: true, name: true, iconUrl: true, themeColor: true },
  });
  const productMap = Object.fromEntries(allProductsForMap.map((p) => [p.slug, p]));

  return (
    <div className="space-y-14">
      {/* ── Hero / self-intro ────────────────────────────────── */}
      <section className="pt-6 space-y-8">
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold font-heading font-mono leading-[1.15]">
            paritto.dev
          </h1>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-lg">
            Next.js を中心としたモダンな技術スタックで、
            個人開発のリアルな試行錯誤を発信しています。
          </p>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 border-t border-b border-border py-5">
          {PROFILE_FACTS.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground font-mono">{label}</dt>
              <dd className="text-sm font-medium mt-0.5">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE_LINKS.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-foreground hover:text-muted-foreground transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a
            href={PROFILE_LINKS.contact.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="text-foreground hover:text-muted-foreground transition-colors"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </section>

      {/* ── Divider ───────────────────────────────────────── */}
      <div className="h-px bg-border" />

      {/* ── Products ──────────────────────────────────────── */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold font-heading">Products</h2>
            <p className="text-xs text-muted-foreground">
              一般公開しているプロダクト。どれも無料ではじめられます。
            </p>
          </div>
          <Link
            href="/products"
            className="shrink-0 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            すべて見る →
          </Link>
        </div>

        <FeaturedBanners detailSlugs={Object.keys(productMap)} />

        {otherProducts.length > 0 && (
          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3">
              <h3 className="text-sm font-bold font-heading shrink-0">
                ほかの制作物
              </h3>
              <div className="flex-1 h-px bg-border" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {otherProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="group flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5 hover:border-foreground/30 transition-colors"
                >
                  <div
                    className="w-9 h-9 rounded-lg overflow-hidden shrink-0 flex items-center justify-center text-xs font-semibold font-heading"
                    style={{
                      backgroundColor: product.themeColor
                        ? `${product.themeColor}20`
                        : "var(--color-muted)",
                      color: product.themeColor ?? undefined,
                    }}
                  >
                    {product.iconUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.iconUrl}
                        alt=""
                        className="w-6 h-6 object-contain"
                      />
                    ) : (
                      product.name.charAt(0)
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold font-heading">
                        {product.name}
                      </span>
                      <span
                        className={`shrink-0 inline-flex items-center rounded-full px-1.5 py-px text-[10px] font-medium ${STATUS_COLORS[product.status] ?? "bg-gray-100 text-gray-700"}`}
                      >
                        {STATUS_LABELS[product.status] ?? product.status}
                      </span>
                    </div>
                    {product.description && (
                      <p className="truncate text-xs text-muted-foreground">
                        {product.description}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ── Divider ───────────────────────────────────────── */}
      <div className="h-px bg-border" />

      {/* ── Recent posts ──────────────────────────────────── */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Blog</h2>
          <Link
            href="/blog"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            すべて見る →
          </Link>
        </div>
        <div className="space-y-3">
          {recentPosts.map((post) => (
            <PostCard
              key={post.slug}
              post={post}
              productInfo={
                post.productSlug ? productMap[post.productSlug] : undefined
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}
