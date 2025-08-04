import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const projects = [
  {
    client: "Local Bakery",
    challenge: "Needed an online ordering system to handle increased demand.",
    results: "30% increase in online orders within the first month.",
    quote: "Our new site made managing orders a piece of cake!",
    imageUrl: "https://placehold.co/600x400.png",
    imageHint: "bakery website"
  },
  {
    client: "Fitness Coach",
    challenge: "Struggled to attract new clients online.",
    results: "Booked 15 new client consultations in the first two weeks.",
    quote: "The website perfectly captures my brand and speaks directly to my ideal client.",
    imageUrl: "https://placehold.co/600x400.png",
    imageHint: "fitness coach"
  },
  {
    client: "Tech Startup",
    challenge: "Required a professional website to impress investors.",
    results: "Successfully secured their first round of seed funding.",
    quote: "The site gave us the credibility we needed. It was a game-changer.",
    imageUrl: "https://placehold.co/600x400.png",
    imageHint: "tech startup"
  },
];

export function Work() {
  return (
    <section id="work" className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects That Speak for Themselves
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Real businesses. Real goals. Real websites that drive leads,
            bookings, and calls.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.client} className="flex flex-col overflow-hidden border-white/10 bg-white/5 transition-transform hover:scale-105 hover:border-accent">
                <Image
                    src={project.imageUrl}
                    alt={`Showcase for ${project.client}`}
                    data-ai-hint={project.imageHint}
                    width={600}
                    height={400}
                    className="h-48 w-full object-cover"
                />
              <CardHeader>
                <CardTitle className="font-headline text-xl text-white">{project.client}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <p><span className="font-semibold text-gray-300">Challenge:</span> <span className="text-gray-400">{project.challenge}</span></p>
                <p><span className="font-semibold text-gray-300">Results:</span> <span className="text-gray-400">{project.results}</span></p>
              </CardContent>
              <CardFooter>
                 <blockquote className="border-l-4 border-accent pl-4 italic text-gray-300">
                    &quot;{project.quote}&quot;
                </blockquote>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-16 text-center">
            <Button size="lg" asChild>
                <a href="#contact">See How Businesses Like Yours Grew with Us</a>
            </Button>
        </div>
      </Container>
    </section>
  );
}
