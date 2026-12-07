import { BentoGrid } from "@/components/landing/bento-grid";
import { Faq } from "@/components/landing/faq";
import { Hero } from "@/components/landing/hero";
import { Pipeline } from "@/components/landing/pipeline";
import { RewriteLab } from "@/components/landing/rewrite-lab";
import { RubricStrip } from "@/components/landing/rubric-strip";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Specimens } from "@/components/landing/specimens";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <BentoGrid />
        <Specimens />
        <RewriteLab />
        <RubricStrip />
        <Pipeline />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
