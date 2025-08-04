import { Container } from "@/components/ui/container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "How long will my website take?",
    answer: "Most projects are delivered in 2–3 weeks, depending on scope.",
  },
  {
    question: "Do you handle everything?",
    answer:
      "Yes — design, development, hosting help, and post-launch support.",
  },
  {
    question: "What do I need to get started?",
    answer:
      "Just an idea of your goal. We’ll help with the rest — layout, content, everything.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Got Questions? Let’s Clear Them Up
            </h2>
          </div>
          <Accordion type="single" collapsible className="mt-12 w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-gray-300">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-12 text-center">
            <Button size="lg" asChild>
              <a href="#contact">Still Unsure? Let’s Talk — No Pressure</a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
