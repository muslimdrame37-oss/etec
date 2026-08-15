import { Link } from "react-router-dom"

import Newsletter from "@/components/Newsletter"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// FAQ organisée en sections — un tableau de sections contenant chacune
// ses questions : le pattern données + map, à deux niveaux cette fois.
const faqSections = [
  {
    heading: "Shopping Information",
    items: [
      {
        question: "How can I track my order?",
        answer:
          "Once your order has been processed and shipped, you'll receive a confirmation email containing a tracking number and a link to track your package. Simply click on the provided link or enter the tracking number on our website's order tracking page to monitor the status and location of your shipment in real-time.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept various payment methods to ensure a convenient shopping experience for our customers. These include major credit and debit cards such as Visa, Mastercard, American Express, as well as digital payment options like PayPal, Apple Pay, Google Pay, and more. Rest assured, all transactions are securely processed to safeguard your financial information.",
      },
      {
        question: "Can I modify or cancel my order after it's been placed?",
        answer:
          "We understand that circumstances may change after placing an order. While we strive to process orders quickly, you may still hav a window of opportunity to modify or cancel your order. To do s please contact our customer support team as soon as possible with your order details. We'll do our best to accommodate your request, but please note that once an order has been processed for shipping, modifications or cancellations may no longer be possible.",
      },
      {
        question: "Do you offer international shipping?",
        answer:
          "Yes, we offer international shipping to select countries worldwide. During the checkout process, you'll have the option to select your preferred shipping method and view estimated delivery times and costs for international orders. Please note that additional customs duties or taxes may apply depending on your country's import regulations, which are the responsibility of the recipient. For more information on international shipping, please refer to our Shipping & Delivery page.",
      },
      {
        question: "How do I contact customer support?",
        answer:
          "We're here to assist you every step of the way. If you have any questions, concerns, or need assistance with your order, our dedicated customer support team is readily available to help. You can reach us via email at support@example.com or through our website's live chat feature during business hours. We strive to respond promptly to ensure a seamless shopping experience for our valued customers.",
      },
    ],
  },
  {
    heading: "Payment Information",
    items: [
      {
        question:
          "Is it safe to enter my credit card information on your website?",
        answer:
          "Absolutely. We take the security of your personal and financial information seriously. Our website is equipped with advanced encryption technology and security protocols to ensure that your data is protected against unauthorized access or interception. When you enter your credit card information during checkout, it is encrypted and transmitted securely to prevent any potential breaches. You can shop with confidence knowing that your information is safe with us.",
      },
      {
        question: "When will my credit card be charged for my order?",
        answer:
          "Your credit card will be charged at the time your order is placed. Once you complete the checkout process and submit your order, the payment will be processed immediately. You'll receive a confirmation email once the transaction is successful, and your order will be processed for shipping according to our standard processing times.",
      },
    ],
  },
  {
    heading: "Order & Returns",
    items: [
      {
        question: "How can I track my order?",
        answer:
          "Once your order has been processed and shipped, you will receive a confirmation email containing a tracking number and instructions on how to track your package. Simply click on the provided tracking link or enter the tracking number on our website's order tracking page to monitor the status and location of your shipment in real-time.",
      },
      {
        question: "What is your return policy?",
        answer:
          "We want you to be completely satisfied with your purchase. If for any reason you are not, we offer a hassle-free return policy. Eligible items can be returned within 30 days of delivery for a refund or exchange. Simply initiate the return process through our website's Returns & Exchanges page, and follow the provided instructions. Please ensure that the item is in its original condition with all tags and packaging intact.",
      },
    ],
  },
]

const FAQ = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* ── En-tête ────────────────────────────────────────────────── */}
      <h1 className="font-heading text-6xl font-semibold">FAQ</h1>
      <p className="mt-6 max-w-md text-muted-foreground">
        Shop our curated selection of premium products, designed to elevate your
        everyday experiences
      </p>

      {/* ── Deux colonnes : Need Help (fixe) | questions (scroll) ──── */}
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        {/* Colonne gauche : sticky = elle reste visible pendant que la
            droite défile. self-start est obligatoire dans une grille,
            sinon la cellule s'étire et sticky n'a aucun effet. */}
        <div className="self-start lg:sticky lg:top-24">
          <h2 className="font-heading text-3xl font-semibold">Need Help?</h2>
          <p className="mt-4 text-sm text-muted-foreground">
            If you have an issue or question that requires immediate assistance,
            you can click the button below to contact with a Customer Service
            representative.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Please allow 06 - 12 business days from the time your package
            arrives back to us for a refund to be issued.
          </p>
          <Link
            to="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "mt-6 w-full"
            )}
          >
            Contact us
          </Link>
        </div>

        {/* Colonne droite : le scroll INTERNE du template.
            max-h borne la hauteur, overflow-y-auto ajoute l'ascenseur
            quand le contenu dépasse — uniquement en desktop (lg:),
            sur mobile tout défile normalement avec la page. */}
        <div className="lg:max-h-full lg:overflow-y-auto lg:border-l lg:border-border lg:pl-10">
          {faqSections.map((section, i) => (
            <section key={section.heading} className={i > 0 ? "mt-16" : ""}>
              <h2 className="font-heading text-3xl font-semibold">
                {section.heading}
              </h2>
              {/* On neutralise le style "bloc unique bordé" du composant
                  (rounded-none border-none overflow-visible) pour obtenir
                  les cartes grises séparées du template */}
              <Accordion className="mt-6 flex flex-col gap-4 overflow-visible rounded-none border-none">
                {section.items.map((item) => (
                  <AccordionItem
                    key={item.question}
                    value={item.question}
                    className="rounded-2xl border-none bg-gray-100 px-2 py-4 not-last:border-b-0"
                  >
                    <AccordionTrigger className="text-md py-5 font-normal hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </div>
      </div>

      {/* ── Newsletter (composant partagé) ─────────────────────────── */}
      <Newsletter />
    </div>
  )
}

export default FAQ
