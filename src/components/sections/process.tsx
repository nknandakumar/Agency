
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
    title: "Discovery Phase",
    description: "Understanding your, goals, pain points, audience, and what sets you apart.",
  },
  {
    step: 2,
    title: "Project Kickoff",
    description: "Setting up projects, aligning on scope and milestones, and diving into the work.",
  },
  {
    step: 3,
    title: "Receive & Refine",
    description: "Sharing initial designs, gathering feedback, and turning it into action.",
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
    <section id="process" ref={sectionRef} className="relative h-[100vh] w-full overflow-hidden bg-background">
      <div className="pin-wrap flex h-full items-center justify-start">
        <div ref={scrollRef} className="animation-wrap flex  items-center">
            <div className="panel flex w-[40vw] shrink-0 items-center justify-center px-8 lg:w-[35vw] lg:px-16">
                 <div className="flex flex-col">
                    <p className="font-mono text-sm uppercase text-gray-400 tracking-widest">(Process)</p>
                    <h2 className="font-headline text-7xl font-extrabold text-white leading-none tracking-tighter md:text-8xl lg:text-9xl">
                        HOW WE
                        <br />
                        WORK
                    </h2>
                </div>
            </div>
          {processSteps.map((step) => (
            <div key={step.step} className="panel flex w-[80vw] max-w-lg shrink-0 items-center justify-center border-l border-white/20 px-8 lg:w-[30vw] lg:px-12">
               <div className="flex h-[300px] flex-col justify-between">
                    <div>
                        <p className="font-mono text-lg font-medium uppercase tracking-wider text-gray-300">
                            Step {step.step}<span className="text-primary">.</span>
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-headline text-5xl font-bold text-white lg:text-6xl">
                            {step.title}
                        </h3>
                        <p className="text-lg text-gray-400">
                            {step.description}
                        </p>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
