import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { HomeHero } from "@/components/HomeHero";
import { StatsBar } from "@/components/StatsBar";
import { SectionHeader } from "@/components/SectionHeader";
import { CategoryGrid } from "@/components/CategoryGrid";
import { FeaturedPricingGrid } from "@/components/FeaturedPricingGrid";
import { Advantages } from "@/components/Advantages";
import { HOME_ADVANTAGES } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <HomeHero />
        <StatsBar />

        <section className="mx-auto max-w-[1240px] px-6 pt-20">
          <SectionHeader
            title="AI 资源包·按场景选购"
            sub="覆盖图片、视频处理两大类，按需购买、即开即用"
          />
          <CategoryGrid />
        </section>

        <section className="mx-auto max-w-[1240px] px-6 pt-20">
          <SectionHeader
            title="热门资源包"
            sub="6 款主力资源包，匹配电商、内容、跨境等高频场景"
          />
          <FeaturedPricingGrid />
        </section>

        <section className="mx-auto max-w-[1240px] px-6 pt-20 pb-12">
          <SectionHeader
            title="为什么选择渲纪元"
            sub="底层算力 · 稳定输出 · 专业支持"
          />
          <Advantages cards={HOME_ADVANTAGES} />
        </section>
      </main>
      <Footer tagline="AI 赋能图像与视频处理，让创作更简单。" />
    </>
  );
}
