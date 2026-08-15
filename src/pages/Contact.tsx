import Newsletter from "@/components/Newsletter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

// Les deux cartes d'information (téléphone / email) — données + map.
const contactInfos = [
  {
    label: "Phone number",
    value: "+ 123 456 789",
    text: "Call our team directly. We will provide information, answer technical questions, or schedule an appointment.",
  },
  {
    label: "E-mail",
    value: "example@gmail.com",
    text: "Use email to provide information about the project. We will respond as soon as possible, providing comprehensive support.",
  },
]

const Contact = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* ── En-tête ────────────────────────────────────────────────── */}
      <h1 className="font-heading text-6xl font-semibold">Contact us</h1>
      <p className="mt-6 max-w-xl text-muted-foreground">
        We're here to assist you with any inquiries, feedback, or assistance
        you may need. Whether you have questions about products, orders, or
        general inquiries, our dedicated customer support team is ready to
        help.
      </p>

      {/* ── Grille : infos à gauche (1/3), formulaire à droite (2/3) ── */}
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {/* Colonne infos : les deux cartes empilées */}
        <div className="flex flex-col gap-5">
          {contactInfos.map((info) => (
            <div
              key={info.label}
              className="flex flex-1 flex-col rounded-4xl bg-muted p-8"
            >
              <p className="font-medium">{info.label}</p>
              <p className="mt-2">{info.value}</p>
              <p className="mt-auto pt-10 text-sm text-muted-foreground">
                {info.text}
              </p>
            </div>
          ))}
        </div>

        {/* Carte formulaire : occupe 2 colonnes sur 3 */}
        <div className="rounded-4xl bg-muted p-8 lg:col-span-2">
          <p className="font-medium">Drop us a message</p>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            We're always here to assist you at Etec. Our customer support team
            is dedicated to addressing your inquiries.
          </p>

          {/* Formulaire statique pour l'instant (pas de backend) —
              il prendra vie au chapitre "formulaires contrôlés". */}
          <form className="mt-6 flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {/* aria-label : le nom accessible, puisque le design
                  n'affiche pas de <Label> visible */}
              <Input
                type="text"
                placeholder="Name"
                aria-label="Name"
                className="bg-background"
                required
              />
              <Input
                type="email"
                placeholder="Email"
                aria-label="Email"
                className="bg-background"
                required
              />
            </div>
            <Textarea
              placeholder="Message"
              aria-label="Message"
              className="min-h-72 bg-background"
              required
            />
            <Button type="submit" size="lg" className="w-full font-bold">
              Send message
            </Button>
          </form>
        </div>
      </div>

      {/* ── Newsletter (composant partagé) ─────────────────────────── */}
      <Newsletter />
    </div>
  )
}

export default Contact
