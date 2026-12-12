/**
 * LP・利用規約・プライバシーポリシーまで揃えて公開しているプロダクト。
 *
 * ほかの制作物は launchpad が書き出した content/products/ から一覧を出すが、
 * この3つはバナーのコピー・配色を各 LP に合わせて作り込むため、
 * 中身は paritto.dev 側（components/featured/）に持つ。
 *
 * `slug` は content/products/<id>.json の id と揃える。一覧ではこの slug の
 * プロダクトをバナー側に寄せ、カード一覧からは外す。
 */
export type FeaturedProductSlug = "zumi" | "clipnote" | "tukekan";

export interface FeaturedProduct {
  slug: FeaturedProductSlug;
  name: string;
  /** LP（公式サイト）のトップ */
  lpUrl: string;
  termsUrl: string;
  privacyUrl: string;
}

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    slug: "clipnote",
    name: "Clipnote",
    lpUrl: "https://clipnote.paritto.dev/",
    termsUrl: "https://clipnote.paritto.dev/terms",
    privacyUrl: "https://clipnote.paritto.dev/privacy",
  },
  {
    slug: "tukekan",
    name: "ツケカン",
    lpUrl: "https://tukekan.paritto.dev/",
    termsUrl: "https://tukekan.paritto.dev/terms",
    privacyUrl: "https://tukekan.paritto.dev/privacy",
  },
  {
    slug: "zumi",
    name: "ZUMI",
    lpUrl: "https://zumi.paritto.dev/",
    termsUrl: "https://zumi.paritto.dev/terms",
    privacyUrl: "https://zumi.paritto.dev/privacy",
  },
];

export const FEATURED_SLUGS: readonly string[] = FEATURED_PRODUCTS.map((p) => p.slug);

export function getFeaturedProduct(slug: string): FeaturedProduct | undefined {
  return FEATURED_PRODUCTS.find((p) => p.slug === slug);
}
