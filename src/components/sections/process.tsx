import { Container } from "@/components/ui/container";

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
  return (
    <section id="process" className="bg-secondary/30 py-20 sm:py-32">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8">
        <div className="lg:col-span-1">
            <p className="text-sm font-medium text-gray-400">(PROCESS)</p>
            <h2 className="mt-2 font-headline text-6xl font-bold tracking-tighter text-white sm:text-7xl">
                HOW WE WORK
            </h2>
        </div>
        <div className="overflow-x-auto lg:col-span-2">
          <div className="flex w-max space-x-8 pb-4">
            {processSteps.map((step) => (
              <div key={step.step} className="flex-shrink-0 w-72 border-l border-white/20 pl-6">
                <p className="font-semibold text-white">
                  STEP {step.step}.
                  <span className="text-accent">.</span>
                </p>
                <h3 className="mt-12 font-headline text-3xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-4 text-gray-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
