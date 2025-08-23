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
  const component = useRef<HTMLDivElement>(null);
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
          end: () => "+=" + slider.current!.offsetWidth
        }
      });
    }, component);
    return () => ctx.revert();
  });


  return (
    <section id="process" className="bg-secondary/30 py-20 sm:py-32" ref={component}>
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8">
        <div className="lg:col-span-1">
            <p className="text-sm font-medium text-gray-400">(PROCESS)</p>
            <h2 className="mt-2 font-headline text-6xl font-bold tracking-tighter text-white sm:text-7xl">
                HOW WE WORK
            </h2>
        </div>
      </Container>
      <div className="mt-16 overflow-x-hidden" ref={slider}>
          <div className="w-[400vw] h-[60vh] flex flex-wrap">
             {processSteps.map((step) => (
              <div key={step.step} className="panel flex-shrink-0 w-screen h-full flex items-center justify-center border-l border-white/20 px-6">
                <div>
                  <p className="font-semibold text-white">
                    STEP {step.step}.
                    <span className="text-accent">.</span>
                  </p>
                  <h3 className="mt-12 font-headline text-3xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-gray-300 max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
      </div>
    </section>
  );
}
