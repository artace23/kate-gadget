import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeader } from "@/components/Section";

const faqs = [
  { q: "Are all your products original?", a: "Yes. Every device we sell is 100% authentic and sealed, sourced directly from official distributors. We never sell refurbished units as new." },
  { q: "Do your products come with a warranty?", a: "Absolutely. All devices include genuine manufacturer or store warranty. Warranty length varies by product — just ask us for the specific coverage before you buy." },
  { q: "How does the installment process work?", a: "Choose your device, then message us on WhatsApp or Messenger. We'll guide you through eligibility and the available monthly plans. Approval is fast and the process is simple." },
  { q: "What payment methods do you accept?", a: "We accept cash, major debit/credit cards, popular e-wallets, and installment plans through our partners. Confirm details with your nearest branch." },
  { q: "Do you offer delivery?", a: "Yes, we offer delivery in select areas, plus convenient in-store pickup at any of our branches. Message us with your location for delivery options and timing." },
];

export default function FAQ() {
  return (
    <section className="max-w-3xl mx-auto px-5 py-16 sm:py-24">
      <SectionHeader center eyebrow="FAQ" title="Questions, answered" subtitle="Everything you need to know before you inquire." />
      <Accordion type="single" collapsible className="w-full space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-2xl px-5 bg-card">
            <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}