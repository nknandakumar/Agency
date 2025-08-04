import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const services = [
  {
    service: "Custom Website Design",
    benefit: "Unique designs tailored to your brand and audience.",
  },
  {
    service: "Web Development",
    benefit: "Fast, functional websites built for performance.",
  },
  {
    service: "Website Maintenance",
    benefit: "We keep your site secure, updated, and running smooth.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What We Do — And What It Does for You
          </h2>
        </div>
        <div className="mt-12">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/40">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-1/3 text-base text-white">Service</TableHead>
                        <TableHead className="text-base text-white">What It Does for You</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {services.map((service) => (
                        <TableRow key={service.service}>
                            <TableCell className="font-medium text-white text-base">{service.service}</TableCell>
                            <TableCell className="text-gray-300 text-base">{service.benefit}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <a href="#contact">Tell Us What You’re Trying to Achieve</a>
          </Button>
        </div>
      </Container>
    </section>
  );
}
