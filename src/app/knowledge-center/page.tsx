import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

const faqs = [
  {
    question: "What is E20 fuel and why is it a concern in India?",
    answer: "E20 fuel is a gasoline blend containing up to 20% ethanol. The Indian government is mandating its availability nationwide. While promoted as a more environmentally friendly option, it can cause significant issues in vehicles not designed for it. The higher ethanol content can corrode rubber and plastic parts in the fuel system, leading to leaks, engine damage, and potentially voided warranties."
  },
  {
    question: "How do I know if my vehicle is E20 compatible?",
    answer: "The best way to determine compatibility is to consult your vehicle's owner's manual. Manufacturers explicitly state the maximum ethanol percentage your vehicle can safely handle. You can also use our License Plate Checker or AI Assistant for a preliminary assessment, or contact your dealership directly. Generally, most vehicles manufactured after 2018 are compliant, but always verify."
  },
  {
    question: "What should I do if I've accidentally used E20 fuel in a non-compliant vehicle?",
    answer: "If you've used E20 fuel in a non-compatible vehicle, it's best to have the fuel tank drained by a professional mechanic as soon as possible. Refill the tank with the manufacturer-recommended fuel (usually E10). Keep a record of this incident and any subsequent service for potential warranty claims."
  },
  {
    question: "How does using E20 fuel affect my vehicle's warranty?",
    answer: "Using a fuel with a higher ethanol content than recommended by the manufacturer can void your vehicle's warranty. If damage occurs to the fuel system or engine, the manufacturer may argue that the damage was caused by negligence and refuse to cover the repairs. For example, Hyundai India has explicitly warned that using more than 10% ethanol blend (E10) can lead to warranty denial."
  },
  {
    question: "What evidence is needed for a successful warranty claim?",
    answer: "Strong evidence is key. This includes detailed service logs (like those from our Service Logger), fuel receipts showing the type of gasoline purchased, and photographic evidence of damage. Our Warranty Claim tool can help you assess the strength of your case based on the logs you provide."
  }
]

export default function KnowledgeCenterPage() {
  return (
    <>
      <PageHeader title="Knowledge Center" />
      <main className="flex-1 p-4 sm:p-6">
        <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>
              Find answers to common questions about E20 fuel, vehicle compatibility, and warranty protection in India.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-left font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
