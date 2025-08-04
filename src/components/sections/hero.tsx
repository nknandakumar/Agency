import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PersonalizedHeroContent } from "./personalized-hero-content";
import Image from "next/image";

export function Hero() {
  const originalHeadline = "We build websites and digital experiences that build trust and grow.";
  const originalSubheadline = "You're here because your business deserves more than a good-looking site. You need a site that works — one that tells your story, builds trust, and turns visitors into customers.";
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
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" asChild>
              <a href="#contact">Get a Website That Sells</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#work">View Our Work</a>
            </Button>
          </div>
        </div>
        <div className="mt-16 sm:mt-24">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/40 ring-1 ring-white/10">
                <Image 
                    src="https://placehold.co/1200x600.png" 
                    alt="Dashboard preview"
                    data-ai-hint="website dashboard"
                    width={1200}
                    height={600}
                    className="rounded-lg"
                    priority
                />
            </div>
        </div>
      </Container>
    </section>
  );
}
