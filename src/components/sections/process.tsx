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
  const component = useRef<HTMLElement>(null);
  const slider = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    let ctx = gsap.context(() => {
      let panels = gsap.utils.toArray(".panel");
      if (panels.length === 0 || !slider.current) return;
      
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: slider.current,
          pin: true,
          scrub: 0.5, // Smoother scrub
          end: () => "+=" + (slider.current!.offsetWidth - window.innerWidth),
        }
      });
    }, component);
    return () => ctx.revert();
  }, { dependencies: [] });


  return (
    <section id="process" className="bg-secondary/30" ref={component}>
        <div className="overflow-hidden">
            <div ref={slider} className="relative flex h-screen w-[400vw]">
                {processSteps.map((step, index) => (
                    <div key={step.step} className="panel flex w-screen items-center justify-center p-8">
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
                             <div className="relative flex h-96 items-center justify-center">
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
