
"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/container";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    step: 1,
    title: "Discovery & Strategy",
    description: "We start by diving deep into your business, goals, and target audience to lay the groundwork for a website that delivers results.",
  },
  {
    step: 2,
    title: "Design & Prototyping",
    description: "Next, we create a custom, conversion-focused design and interactive prototype so you can experience the site before it's built.",
  },
  {
    step: 3,
    title: "Development & Testing",
    description: "Our team brings the design to life with clean, efficient code, ensuring your website is fast, responsive, and bug-free on all devices.",
  },
  {
    step: 4,
    title: "Launch & Optimization",
    description: "After launch, we monitor performance and provide ongoing support and optimization to ensure your new website continues to drive growth.",
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!scrollRef.current || !sectionRef.current) return;
    
    const getToValue = () => -(scrollRef.current!.scrollWidth - window.innerWidth);

    let ctx = gsap.context(() => {
      gsap.fromTo(
        scrollRef.current,
        { x: 0 },
        {
          x: getToValue,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${scrollRef.current!.scrollWidth - window.innerWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);
    
    return () => ctx.revert();
  }, []);


  return (
    <section id="process" ref={sectionRef} className="relative h-[100vh] w-full overflow-hidden bg-secondary/30">
      <div className="pin-wrap flex h-full items-center justify-start">
        <div ref={scrollRef} className="animation-wrap flex items-center gap-16 px-16">
          {processSteps.map((step) => (
            <div key={step.step} className="panel flex w-[90vw] max-w-5xl shrink-0 items-center justify-center lg:w-[60vw]">
              <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
                <div className="flex flex-col items-start space-y-4 max-w-lg">
                  <p className="text-base font-semibold uppercase tracking-widest text-accent">
                    Step {String(step.step).padStart(2, '0')}
                  </p>
                  <h3 className="font-headline text-4xl font-bold text-white md:text-5xl">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-300">
                    {step.description}
                  </p>
                </div>
                <div className="relative hidden h-96 items-center justify-center lg:flex">
                  <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl"></div>
                  <p className="font-headline text-[16rem] font-bold text-white text-opacity-10 leading-none">
                    {String(step.step).padStart(2, '0')}
                  </p>
                </div>
              </Container>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
