import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const processSteps = [
  {
    step: 1,
    title: "Discovery Call",
    description: "We understand your business, goals, and audience.",
  },
  {
    step: 2,
    title: "Plan & Strategy",
    description: "You get a custom layout, sitemap, and timeline.",
  },
  {
    step: 3,
    title: "Design & Build",
    description: "We craft the experience — clean, fast, and user-first.",
  },
  {
    step: 4,
    title: "Launch & Support",
    description: "We go live, then stick around to support and improve.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-secondary/30 py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Process, Your Growth
          </h2>
        </div>
        <div className="relative mt-16">
          <div
            className="absolute left-1/2 top-0 -ml-px h-full w-0.5 bg-gradient-to-b from-transparent via-accent to-transparent"
            aria-hidden="true"
          ></div>
          <div className="relative space-y-16">
            {processSteps.map((step, index) => (
              <div
                key={step.step}
                className="relative flex items-start gap-8"
              >
                <div className="relative flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary ring-8 ring-background">
                    <span className="font-headline text-lg font-bold text-white">
                      {step.step}
                    </span>
                  </div>
                </div>
                <div className="mt-2 flex-grow">
                  <h3 className="text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-gray-300">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 text-center">
          <Button size="lg" asChild>
            <a href="#contact">See If We’re a Good Fit in 15 Minutes</a>
          </Button>
        </div>
      </Container>
    </section>
  );
}
