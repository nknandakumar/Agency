import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PersonalizedHeroContent } from "./personalized-hero-content";
import Image from "next/image";

export function Hero() {
  const originalHeadline = "You've reached the right place to turn your online presence into powerful business asset .";
  const originalSubheadline = "high-converting websites designed to attract, engage, and turn visitors into customers.";


  return (
    <section id="hero" className="relative overflow-hidden py-20 min-h-[100vh] md:py-32 lg:py-40 md:min-h-0 flex items-center">

      <Container className="relative z-10">
        <div className="mx-auto max-w-5xl text-center">
          <PersonalizedHeroContent
            originalHeadline={originalHeadline}
            originalSubheadline={originalSubheadline}

          />
          <div className="mt-10 flex items-center justify-center gap-x-6 ">
            <Button size="lg" className="rounded-full" asChild>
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
