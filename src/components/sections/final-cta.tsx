import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section id="final-cta" className="py-20 sm:py-32">
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl bg-primary/80 px-6 py-24 text-center shadow-2xl sm:px-16">
          <h2 className="font-headline mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            You’re One Call Away From a Smarter Website
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-200">
            If your website isn&apos;t helping your business grow, it&apos;s holding it back. Let&apos;s change that.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button variant="default" size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                <a href="#contact">Book a Free Website Strategy Call Now</a>
            </Button>
          </div>
          <svg
            viewBox="0 0 1024 1024"
            className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
            aria-hidden="true"
          >
            <circle cx={512} cy={512} r={512} fill="url(#gradient)" fillOpacity="0.7" />
            <defs>
              <radialGradient id="gradient">
                <stop stopColor="hsl(var(--accent))" />
                <stop offset={1} stopColor="hsl(var(--primary))" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </Container>
    </section>
  );
}
