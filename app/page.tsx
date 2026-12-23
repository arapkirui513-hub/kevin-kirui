import { About } from "@/components/home/About";
import { CTA } from "@/components/home/CTA";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Hero } from "@/components/home/Hero";
import { ProofStrip } from "@/components/home/ProofStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <FeaturedWork />
      <About />
      <CTA />
    </>
  );
}
