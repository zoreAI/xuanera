import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, type ProductSlug } from "@/lib/products";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ProductHero } from "@/components/ProductHero";
import { StatsBar } from "@/components/StatsBar";
import { SectionHeader } from "@/components/SectionHeader";
import { PricingTiers } from "@/components/PricingTiers";
import { UseCases } from "@/components/UseCases";
import { Advantages } from "@/components/Advantages";

export function generateStaticParams() {
  return Object.keys(PRODUCTS).map((slug) => ({ slug }));
}

export function generateMetadata({
  params
}: {
  params: { slug: string };
}): Metadata {
  const p = PRODUCTS[params.slug as ProductSlug];
  if (!p) return { title: "渲纪元" };
  return {
    title: `${p.productName} · ${p.badge} — 渲纪元`,
    description: p.heroSub
  };
}

export default function ProductPage({
  params
}: {
  params: { slug: string };
}) {
  const product = PRODUCTS[params.slug as ProductSlug];
  if (!product) notFound();

  return (
    <>
      <Nav />
      <Breadcrumb
        parts={[
          { label: "首页", href: "/" },
          { label: product.parentLabel, href: "/products/jingxiang" },
          { label: product.domain }
        ]}
      />
      <main>
        <ProductHero product={product} />
        <StatsBar />

        <section className="mx-auto max-w-[1240px] px-6 pt-20">
          <SectionHeader title={product.pricingTitle} sub={product.pricingSub} />
          <PricingTiers tiers={product.tiers} />
        </section>

        {product.usecases.length > 0 && (
          <section className="mx-auto max-w-[1240px] px-6 pt-20">
            <SectionHeader
              title="适用场景"
              sub={`${product.domain} · 多场景覆盖`}
            />
            <UseCases cards={product.usecases} />
          </section>
        )}

        {product.advantages.length > 0 && (
          <section className="mx-auto max-w-[1240px] px-6 pt-20 pb-12">
            <SectionHeader title={product.advantageTitle} />
            <Advantages cards={product.advantages} />
          </section>
        )}
      </main>
      <Footer tagline={product.footerTagline} />
    </>
  );
}
