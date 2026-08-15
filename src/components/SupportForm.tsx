import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "./ui/textarea"

const Login = () => {
  return (
    <div className="flex items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Get in touch with our team today</CardTitle>
          <CardDescription>
            Need any help? Send us a message using the form below and we'll get
            back to you as fast as we can!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2">
                <Input id="name" type="name" placeholder="Name" required />
                <Input id="email" type="email" placeholder="Email" required />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center"></div>
                <Textarea placeholder="Message" required />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full">
            Send Message
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

export default Login
