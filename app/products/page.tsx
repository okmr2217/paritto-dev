import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { PageHero } from "@/components/page-hero";
import { ProductsClient } from "./products-client";
import { FEATURED_SLUGS } from "@/lib/featured-products";
import { FeaturedBanners } from "@/components/featured/featured-banners";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Products",
  description:
    "個人開発した Web アプリやツールの一覧。各プロダクトの概要・ステータス・リリース履歴を確認できます。",
};

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: { isPublic: true },
    orderBy: { sortOrder: "asc" },
    select: {
      slug: true,
      name: true,
      description: true,
      category: true,
      status: true,
      iconUrl: true,
      themeColor: true,
      sortOrder: true,
      createdAt: true,
      releases: {
        where: { isDraft: false },
        orderBy: { releaseDate: "desc" },
        take: 1,
        select: { version: true, releaseDate: true },
      },
    },
  });

  const stats = {
    total: products.length,
    released: products.filter((p) =>
      ["RELEASED", "MAINTENANCE"].includes(p.status),
    ).length,
    developing: products.filter((p) =>
      ["DEVELOPING", "IDEA"].includes(p.status),
    ).length,
  };

  // 公開プロダクトは上のバナーで出すので、一覧（フィルタ・テーブル）からは外す
  const serializedProducts = products
    .filter((p) => !FEATURED_SLUGS.includes(p.slug))
    .map((p) => ({
    slug: p.slug,
    name: p.name,
    description: p.description,
    category: p.category as string,
    status: p.status as string,
    iconUrl: p.iconUrl ?? null,
    themeColor: p.themeColor ?? null,
    sortOrder: p.sortOrder,
    latestVersion: p.releases[0]?.version ?? null,
    latestVersionDate: p.releases[0]?.releaseDate.toISOString() ?? null,
    createdAt: p.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-8 pt-6">
      {/* Header with stats */}
      <div className="space-y-4">
        <PageHero
          title="Products"
          description="個人開発した制作物の一覧です。"
        />
        <div className="flex gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{stats.total}</span>
            プロダクト
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 dark:bg-green-900/30 px-3 py-1 text-xs text-green-700 dark:text-green-400">
            <span className="font-semibold">{stats.released}</span>
            リリース済
          </span>
          {stats.developing > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 px-3 py-1 text-xs text-blue-700 dark:text-blue-400">
              <span className="font-semibold">{stats.developing}</span>
              開発中
            </span>
          )}
        </div>
      </div>

      {/* Featured: LP・規約まで揃えて公開しているプロダクト */}
      <section className="space-y-4">
        <SectionHeading
          title="公開中のプロダクト"
          description="LP・利用規約・プライバシーポリシーを整えて、一般公開しているプロダクトです。"
        />
        <FeaturedBanners detailSlugs={products.map((p) => p.slug)} />
      </section>

      {/* Filter and grid (client) — break out of padding for wider layout */}
      <section className="space-y-4">
        <SectionHeading
          title="そのほかの制作物"
          description="開発中・試作中のものも含めた、個人開発の記録です。"
        />
        <div className="-mx-4 sm:-mx-6 px-4 sm:px-6">
          <Suspense fallback={null}>
            <ProductsClient products={serializedProducts} />
          </Suspense>
        </div>
      </section>

      {/* Past works archive */}
      <Link
        href="/posts/past-works"
        className="group flex items-center justify-between rounded-xl border border-border bg-muted/30 px-6 py-4 transition-colors hover:border-accent/50 hover:bg-muted/60"
      >
        <div className="space-y-0.5">
          <p className="text-sm font-medium">過去のプロダクト一覧</p>
          <p className="text-xs text-muted-foreground">
            Prisma 移行前に開発したサービスのアーカイブ
          </p>
        </div>
        <span className="text-muted-foreground transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>
  );
}

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-bold font-heading shrink-0">{title}</h2>
        <div className="flex-1 h-px bg-border" />
      </div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  );
}
