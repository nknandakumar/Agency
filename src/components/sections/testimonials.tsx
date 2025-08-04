"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    quote:
      "We were skeptical. But the first week after launch? Five new inquiries from our website alone.",
    author: "Small Business Owner",
  },
  {
    quote:
      "They understood what our customers needed — more than we did. That’s rare.",
    author: "Service Provider",
  },
  {
    quote: "Our new site isn't just a brochure, it's an employee that works 24/7 to get us leads. The results speak for themselves.",
    author: "E-commerce Store Owner"
  }
];

export function Testimonials() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <section id="testimonials" className="bg-secondary/30 py-20 sm:py-32">
        <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Business Owners Like You Said This
          </h2>
        </div>
        <Carousel
            plugins={[plugin.current]}
            className="w-full max-w-4xl mx-auto mt-12"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            opts={{
                loop: true,
            }}
            >
            <CarouselContent>
                {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                    <div className="p-1">
                        <div className="flex flex-col items-center justify-center p-6 text-center">
                            <blockquote className="text-xl italic text-white md:text-2xl">
                                “{testimonial.quote}”
                            </blockquote>
                            <cite className="mt-4 not-italic text-gray-400">— {testimonial.author}</cite>
                        </div>
                    </div>
                </CarouselItem>
                ))}
            </CarouselContent>
            </Carousel>
            <div className="mt-12 text-center">
                <Button size="lg" asChild>
                    <a href="#contact">Let’s Add Your Story Here</a>
                </Button>
            </div>
        </Container>
    </section>
  )
}
