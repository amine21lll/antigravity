import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How do I receive my tickets?",
    answer:
      "After your purchase, you will receive your e-tickets by email within minutes. You can also download them from your personal account. Present the QR code on your phone or print the ticket to access the stadium.",
  },
  {
    question: "Can I modify or cancel my order?",
    answer:
      "Modifications are possible up to 48h before the match, subject to availability. Cancellations are not refundable unless the match is cancelled.",
  },
  {
    question: "Are there reduced rates?",
    answer:
      "Yes, reduced rates are available for children under 12 (-50%), students (-25%), and people with reduced mobility (free for the companion). Proof will be required at the entrance.",
  },
  {
    question: "How many tickets can I buy?",
    answer:
      "You can buy up to 4 tickets per match per account. For groups of more than 10 people, please contact our group service at groups@worldcup2026.com.",
  },
  {
    question: "How do I access the stadium with my ticket?",
    answer:
      "Present your e-ticket (QR code) at the stadium gates at least 2 hours before kickoff. A security check is performed at the entrance. Gates open 3 hours before the match for VIP ticket holders.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept credit cards (Visa, Mastercard, Amex), PayPal, and bank transfers. Payment in installments is available for select orders.",
  },
]

export function TicketFAQ() {
  return (
    <section className="py-16 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-muted-foreground">Everything you need to know about ticket purchases</p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
