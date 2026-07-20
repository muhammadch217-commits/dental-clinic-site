import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { Faq } from "@/lib/site-data"

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <Accordion className="mx-auto max-w-3xl">
      {faqs.map((faq, index) => (
        // Base UI's Accordion identifies items by `value`, not by index
        // alone, but since this list is static, the index is a stable key.
        <AccordionItem key={faq.question} value={index}>
          <AccordionTrigger className="text-base">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
