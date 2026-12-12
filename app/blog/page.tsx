import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllPosts } from "@/lib/posts";
import { Search } from "@/components/search";
import { PageHero } from "@/components/page-hero";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Next.js・React・TypeScript などモダンなフロントエンド技術を使った個人開発の記録・技術メモを発信しています。",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const productMap = Object.fromEntries(
    getProducts().map((p) => [p.id, { slug: p.id, name: p.name, iconUrl: p.icon, themeColor: p.themeColor }]),
  );

  return (
    <div className="space-y-8 pt-6">
      <PageHero
        title="Blog"
        description="Next.jsを中心としたモダンな技術スタックによる個人開発について発信しています。"
      />
      <Suspense fallback={null}>
        <Search posts={posts} productMap={productMap} />
      </Suspense>
    </div>
  );
}
