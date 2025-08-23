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
          end: () => "+=" + (slider.current!.offsetWidth)
        }
      });
    }, component);
    return () => ctx.revert();
  }, { dependencies: [] });


  return (
    <section id="process" className="bg-secondary/30" ref={component}>
        <div className="relative h-[300vh]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <Container className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="pr-8">
                        <p className="text-sm font-medium text-gray-400">(PROCESS)</p>
                        <h2 className="mt-2 font-headline text-6xl font-bold tracking-tighter text-white sm:text-7xl">
                            HOW WE WORK
                        </h2>
                    </div>
                </Container>

                <div className="absolute left-1/2 top-0 flex h-full w-[200vw] items-center" ref={slider}>
                    <div className="flex w-[400vw]">
                         {processSteps.map((step) => (
                          <div key={step.step} className="panel flex w-screen items-center justify-start border-l border-white/20 px-12">
                            <div className="max-w-md">
                              <p className="font-semibold text-white">
                                STEP {step.step}.
                                <span className="text-accent">.</span>
                              </p>
                              <h3 className="mt-12 font-headline text-4xl font-bold text-white">
                                {step.title}
                              </h3>
                              <p className="mt-4 text-gray-300">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
