import { useCart } from "@/context/CartContext"
import { useState } from "react"
const Commande = () => {
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const { dispatch } = useCart()
  const [isSent, setIsSent] = useState(false)
  return (
    <>
      <div className="mx-auto flex h-screen max-w-7xl flex-col items-center justify-center">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (
              !fullName.trim() ||
              !phone.trim() ||
              !address.trim() ||
              !email.trim()
            ) {
              setError("Please fill in all fields.")
              setIsSent(false)
              return
            }
            // ici partirait l'appel au serveur pour enregistrer la commande
            setError("")
            dispatch({ type: "CLEAR" })
            setFullName("")
            setPhone("")
            setAddress("")
            setEmail("")
            setIsSent(true)
          }}
          className="flex w-90 flex-col gap-2 rounded-2xl border p-10 shadow-xl md:w-md lg:w-2xl"
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="fn">Full name</label>
            <input
              type="text"
              name="fullName"
              id="fn"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ex: Muslim Dramé"
              className="rounded-lg border p-2"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="tel">Your phone</label>
            <input
              type="tel"
              name="phone"
              id="tel"
              placeholder="Ex: 77 123 45 67 "
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-lg border p-2"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="address">Your address</label>
            <input
              type="text"
              name="address"
              id="address"
              placeholder="Ex: Médina"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="rounded-lg border p-2"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="email">Your E-mail</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Ex: name@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border p-2"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="flex items-center justify-center border border-red-200 bg-white p-2 text-[12px] text-red-500"
            >
              {error}
            </p>
          )}
          {isSent && (
            <p
              role="status"
              className="flex items-center justify-center border border-green-200 bg-white p-2 text-[15px] font-bold text-green-500"
            >
              Order sent. Thanks!
            </p>
          )}
          <button
            type="submit"
            className="cursor-pointer rounded-2xl bg-black p-2 font-bold text-white hover:bg-gray-600"
          >
            Buy
          </button>
        </form>
      </div>
    </>
  )
}

export default Commande
