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
    description: "Understanding your goals, pain points, audience, and what sets you apart.",
  },
  {
    step: 2,
    title: "Project Kickoff",
    description: "Setting up projects, aligning on scope and milestones, and diving into the work.",
  },
  {
    step: 3,
    title: "Receive & Refine",
    description: "Sharing initial designs, gathering feedback, and turning it into a polished product.",
  },
  {
    step: 4,
    title: "Launch & Support",
    description: "We go live, then stick around to support and improve your new conversion-focused website.",
  },
];

export function Process() {
  const component = useRef<HTMLElement>(null);
  const slider = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    let ctx = gsap.context(() => {
      let panels = gsap.utils.toArray(".panel");
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: slider.current,
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
          end: () => "+=" + slider.current!.offsetWidth,
        }
      });
    }, component);
    return () => ctx.revert();
  }, { dependencies: [] });


  return (
    <section id="process" className="bg-secondary/30" ref={component}>
        <div className="overflow-hidden">
            <div ref={slider} className="flex h-screen w-[400vw]">
                {processSteps.map((step, index) => (
                    <div key={step.step} className="panel flex w-screen items-center justify-center">
                        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                            <div className={index % 2 === 0 ? "lg:order-last" : ""}>
                                <div className="space-y-4">
                                    <p className="text-sm font-medium uppercase tracking-widest text-gray-400">
                                        Step {String(step.step).padStart(2, '0')}
                                    </p>
                                    <h3 className="font-headline text-4xl font-bold text-white md:text-5xl">
                                        {step.title}
                                    </h3>
                                    <p className="text-lg text-gray-300">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                             <div className="relative flex h-96 items-center justify-center">
                                <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl"></div>
                                <p className="font-headline text-[12rem] font-bold text-white text-opacity-10">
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
