import { Field } from "./ui/field"
import { Input } from "./ui/input"
import { Button } from "./ui/button"

const Newsletter = () => {
  return (
    <section className="mt-20 flex flex-col items-center justify-between gap-3 rounded-2xl bg-gray-100/80 py-15">
      <p className="text-3xl font-semibold">Subscribe to our email</p>
      <p className="text-3xl">newsletter and get 15% off</p>
      <p>
        Be the first to know about the latest in tech trends, exclusive offers,
        and exciting product launches by subscribing to our newsletter.
      </p>
      <Field orientation="horizontal">
        <div className="flex w-2xl items-center justify-center gap-4">
          <Input type="email" placeholder="Your email address" />
          <Button>Subscribe</Button>
        </div>
      </Field>
    </section>
  )
}

export default Newsletter
