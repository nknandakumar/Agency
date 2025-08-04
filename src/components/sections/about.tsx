import { Container } from "@/components/ui/container";

export function About() {
  return (
    <section
      id="about"
      className="bg-secondary/30 py-20 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-white sm:text-4xl">
            We Don’t Just Build Sites. We Build Your Online Salesperson.
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            At <span className="font-semibold text-white">ConversionSites</span>, we’re focused on helping small businesses grow with websites built for real-world results.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 text-center lg:max-w-none lg:grid-cols-3">
            <div className="flex flex-col items-center p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white">We don’t design for ourselves.</h3>
            </div>
            <div className="flex flex-col items-center p-6 rounded-lg border-2 border-accent shadow-2xl shadow-accent/20">
                <h3 className="text-xl font-semibold text-white">We don’t even design for our clients.</h3>
            </div>
            <div className="flex flex-col items-center p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-white">We design for your <span className="text-accent font-bold">audience.</span></h3>
            </div>
        </div>
        <div className="mt-12 text-center">
             <p className="text-lg text-gray-400">
                Because when they take action, your business grows. <br/>
                And when you make money, <span className="font-bold text-white">we make money.</span>
            </p>
            <p className="mt-4 font-headline text-xl text-white">No fluff. No jargon. Just websites that perform.</p>
        </div>
      </Container>
    </section>
  );
}
