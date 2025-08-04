import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PersonalizedHeroContent } from "./personalized-hero-content";
import Image from "next/image";

export function Hero() {
  const originalHeadline = "We build websites and digital experiences that build trust and growth.";
  const originalSubheadline = "High-converting websites that bring your online presence into a powerful business asset — designed to turn visitors into customers";
  const smallScreenHeadline = "High-converting websites that turn your online presence into profit.";

  return (
    <section id="hero" className="relative overflow-hidden py-20 md:py-32 lg:py-40">
       <div 
        aria-hidden="true" 
        className="absolute inset-0 z-0 grid grid-cols-2 -space-x-52 opacity-20">
        <div className="h-56 bg-gradient-to-br from-primary to-purple-400 blur-[106px] dark:from-indigo-700"></div>
        <div className="h-32 bg-gradient-to-r from-accent to-purple-300 blur-[106px] dark:to-violet-700"></div>
      </div>
      <Container className="relative z-10">
        <div className="mx-auto max-w-5xl text-center">
          <PersonalizedHeroContent 
            originalHeadline={originalHeadline}
            originalSubheadline={originalSubheadline}
            smallScreenHeadline={smallScreenHeadline}
          />
          <div className="mt-10 flex items-center justify-center gap-x-6 rounded-full">
            <Button size="lg" asChild>
              <a href="#contact">Contact</a>
            </Button>
            <Button size="lg" className="rounded-full border" variant="outline" asChild>
              <a href="#work">View Our Work</a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
