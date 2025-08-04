import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const benefits = [
  { text: "Designed for conversion, not confusion" },
  { text: "Built around your audience’s behavior" },
  { text: "Clear layout + clear copy = faster decisions" },
  { text: "You own it — no hidden fees or tech traps" },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
          <div>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Why Choose Us? Because Pretty Isn&apos;t Enough.
            </h2>
            <p className="mt-6 text-lg text-gray-300">
              Most websites look fine. But they don&apos;t <span className="italic">do</span> anything. No leads. No calls. No conversions. You end up paying for a site that collects dust — while your competitors collect clients.
            </p>
            <p className="mt-4 text-lg font-semibold text-white">
              We build with one goal in mind: make your website your best salesperson. It speaks clearly, loads fast, and builds trust. It makes people <span className="text-accent">want to click, book, and buy.</span>
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-xl">
             <h3 className="font-headline text-2xl font-bold text-white">The Benefits of a Site That Works</h3>
             <ul className="mt-6 space-y-4">
                {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                        <span className="text-lg text-gray-300">{benefit.text}</span>
                    </li>
                ))}
             </ul>
          </div>
        </div>
        <div className="mt-16 text-center">
            <Button size="lg" asChild>
              <a href="#contact">Let’s Build a Website That Works as Hard as You Do</a>
            </Button>
          </div>
      </Container>
    </section>
  );
}
