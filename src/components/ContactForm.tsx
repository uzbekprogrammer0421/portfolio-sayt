// import { useState } from "react"

// const TOKEN = import.meta.env.VITE_BOT_TOKEN
// const CHAT_ID = import.meta.env.VITE_CHAT_ID

// export default function ContactForm() {
//   const [form, setForm] = useState({ name: "", email: "", message: "" })
//   const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle")

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
//   }

//   const send = async () => {
//     if (!form.name.trim() || !form.message.trim()) return
//     setStatus("sending")

//     const text =
//       `📬 *Portfolio saytdan yangi xabar!*\n\n` +
//       `👤 *Ism:* ${form.name}\n` +
//       `📧 *Email:* ${form.email || "ko'rsatilmagan"}\n\n` +
//       `💬 *Xabar:*\n${form.message}`

//     try {
//       const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "Markdown" }),
//       })
//       const data = await res.json()
//       if (data.ok) {
//         setStatus("ok")
//         setForm({ name: "", email: "", message: "" })
//       } else {
//         setStatus("err")
//       }
//     } catch {
//       setStatus("err")
//     }
//   }

//   return (
//     <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
//       <h3 className="font-syne font-bold text-xl text-slate-100 mb-6">Xabar yuborish</h3>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
//         <div>
//           <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
//             ISM *
//           </label>
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             placeholder="Ismingiz"
//           />
//         </div>
//         <div>
//           <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
//             EMAIL
//           </label>
//           <input
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="email@example.com"
//           />
//         </div>
//       </div>

//       <div className="mb-5">
//         <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
//           XABAR *
//         </label>
//         <textarea
//           name="message"
//           rows={4}
//           value={form.message}
//           onChange={handleChange}
//           placeholder="Loyiha haqida yozing..."
//         />
//       </div>

//       {status === "ok" && (
//         <div className="px-4 py-3 rounded-lg bg-teal-400/10 border border-teal-400/30 text-teal-400 text-sm mb-4">
//           ✅ Xabaringiz Telegramga yuborildi! Tez orada javob beraman.
//         </div>
//       )}
//       {status === "err" && (
//         <div className="px-4 py-3 rounded-lg bg-orange-400/10 border border-orange-400/30 text-orange-400 text-sm mb-4">
//           ❌ Xatolik yuz berdi.
//         </div>
//       )}

//       <button
//         onClick={send}
//         disabled={status === "sending"}
//         className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
//       >
//         {status === "sending" ? "Yuborilmoqda..." : "Yuborish →"}
//       </button>
//     </div>
//   )
// }


// import { useState } from "react"

// const TOKEN = import.meta.env.VITE_BOT_TOKEN
// const CHAT_ID = import.meta.env.VITE_CHAT_ID

// type FormState = {
//   name: string
//   email: string
//   phone: string
//   message: string
// }

// type Errors = Partial<Record<keyof FormState, string>>

// function validate(form: FormState): Errors {
//   const errors: Errors = {}

//   // NAME
//   if (!form.name.trim()) {
//     errors.name = "Ism majburiy"
//   } else if (form.name.trim().length < 2) {
//     errors.name = "Ism kamida 2 ta harf bo'lishi kerak"
//   }

//   // EMAIL
//   if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
//     errors.email = "Email formati noto'g'ri"
//   }

//   // PHONE
//   if (form.phone) {
//     const cleaned = form.phone.replace(/\D/g, "")

//     if (!/^998\d{9}$/.test(cleaned)) {
//       errors.phone = "Telefon raqam +998901234567 formatida bo'lishi kerak"
//     }
//   }

//   // MESSAGE
//   if (!form.message.trim()) {
//     errors.message = "Xabar majburiy"
//   } else if (form.message.trim().length < 10) {
//     errors.message = "Xabar kamida 10 ta belgi bo'lishi kerak"
//   }

//   return errors
// }

// export default function ContactForm() {
//   const [form, setForm] = useState<FormState>({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   })

//   const [errors, setErrors] = useState<Errors>({})
//   const [touched, setTouched] = useState<
//     Partial<Record<keyof FormState, boolean>>
//   >({})

//   const [status, setStatus] = useState<
//     "idle" | "sending" | "ok" | "err"
//   >("idle")

//   // FORMAT PHONE
//   const formatPhone = (value: string) => {
//     const digits = value.replace(/\D/g, "").slice(0, 12)

//     if (!digits.startsWith("998")) {
//       return digits
//     }

//     const part1 = digits.slice(0, 3)
//     const part2 = digits.slice(3, 5)
//     const part3 = digits.slice(5, 8)
//     const part4 = digits.slice(8, 10)
//     const part5 = digits.slice(10, 12)

//     let result = `+${part1}`

//     if (part2) result += ` ${part2}`
//     if (part3) result += ` ${part3}`
//     if (part4) result += ` ${part4}`
//     if (part5) result += ` ${part5}`

//     return result
//   }

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target

//     let filteredValue = value

//     // PHONE ONLY NUMBERS
//     if (name === "phone") {
//       filteredValue = formatPhone(value)
//     }

//     const updated = {
//       ...form,
//       [name]: filteredValue,
//     }

//     setForm(updated)

//     if (touched[name as keyof FormState]) {
//       setErrors(validate(updated))
//     }
//   }

//   const handleBlur = (
//     e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const name = e.target.name as keyof FormState

//     setTouched((prev) => ({
//       ...prev,
//       [name]: true,
//     }))

//     setErrors(validate(form))
//   }

//   const send = async () => {
//     const allTouched = {
//       name: true,
//       email: true,
//       phone: true,
//       message: true,
//     }

//     setTouched(allTouched)

//     const errs = validate(form)

//     setErrors(errs)

//     if (Object.keys(errs).length > 0) return

//     setStatus("sending")

//     const text =
//       `📬 *Portfolio saytdan yangi xabar!*\n\n` +
//       `👤 *Ism:* ${form.name}\n` +
//       `📧 *Email:* ${form.email || "ko'rsatilmagan"}\n` +
//       `📞 *Telefon:* ${form.phone || "ko'rsatilmagan"}\n\n` +
//       `💬 *Xabar:*\n${form.message}`

//     try {
//       const res = await fetch(
//         `https://api.telegram.org/bot${TOKEN}/sendMessage`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             chat_id: CHAT_ID,
//             text,
//             parse_mode: "Markdown",
//           }),
//         }
//       )

//       const data = await res.json()

//       if (data.ok) {
//         setStatus("ok")

//         setForm({
//           name: "",
//           email: "",
//           phone: "",
//           message: "",
//         })

//         setTouched({})
//         setErrors({})
//       } else {
//         setStatus("err")
//       }
//     } catch {
//       setStatus("err")
//     }
//   }

//   const Field = ({
//     label,
//     required,
//     name,
//     children,
//   }: {
//     label: string
//     required?: boolean
//     name: keyof FormState
//     children: React.ReactNode
//   }) => (
//     <div>
//       <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
//         {label}{" "}
//         {required && <span className="text-teal-400">*</span>}
//       </label>

//       {children}

//       {touched[name] && errors[name] && (
//         <p className="mt-1 text-xs text-red-400">
//           {errors[name]}
//         </p>
//       )}
//     </div>
//   )

//   return (
//     <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
//       <h3 className="font-syne font-bold text-xl text-slate-100 mb-6">
//         Xabar yuborish
//       </h3>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
//         {/* NAME */}
//         <Field label="ISM" required name="name">
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             placeholder="Ismingiz"
//             className={`w-full ${
//               touched.name && errors.name
//                 ? "border-red-500/60 focus:border-red-400"
//                 : ""
//             }`}
//           />
//         </Field>

//         {/* EMAIL */}
//         <Field label="EMAIL" name="email">
//           <input
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             placeholder="email@example.com"
//             className={`w-full ${
//               touched.email && errors.email
//                 ? "border-red-500/60 focus:border-red-400"
//                 : ""
//             }`}
//           />
//         </Field>
//       </div>

//       {/* PHONE */}
//       <div className="mb-4">
//         <Field label="TELEFON RAQAM" name="phone">
//           <input
//             name="phone"
//             type="tel"
//             value={form.phone}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             placeholder="+998 90 123 45 67"
//             className={`w-full ${
//               touched.phone && errors.phone
//                 ? "border-red-500/60 focus:border-red-400"
//                 : ""
//             }`}
//           />
//         </Field>
//       </div>

//       {/* MESSAGE */}
//       <div className="mb-5">
//         <Field label="XABAR" required name="message">
//           <textarea
//             name="message"
//             rows={4}
//             value={form.message}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             placeholder="Loyiha haqida yozing..."
//             className={`w-full ${
//               touched.message && errors.message
//                 ? "border-red-500/60 focus:border-red-400"
//                 : ""
//             }`}
//           />
//         </Field>
//       </div>

//       {/* SUCCESS */}
//       {status === "ok" && (
//         <div className="px-4 py-3 rounded-lg bg-teal-400/10 border border-teal-400/30 text-teal-400 text-sm mb-4">
//           ✅ Xabaringiz Telegramga yuborildi! Tez orada javob
//           beraman.
//         </div>
//       )}

//       {/* ERROR */}
//       {status === "err" && (
//         <div className="px-4 py-3 rounded-lg bg-orange-400/10 border border-orange-400/30 text-orange-400 text-sm mb-4">
//           ❌ Xatolik yuz berdi. Qaytadan urinib ko'ring.
//         </div>
//       )}

//       {/* BUTTON */}
//       <button
//         onClick={send}
//         disabled={status === "sending"}
//         className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
//       >
//         {status === "sending"
//           ? "Yuborilmoqda..."
//           : "Yuborish →"}
//       </button>
//     </div>
//   )
// }



import { useState } from "react"

const TOKEN = import.meta.env.VITE_BOT_TOKEN
const CHAT_ID = import.meta.env.VITE_CHAT_ID

type FormState = {
  name: string
  email: string
  phone: string
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>

function validate(form: FormState): Errors {
  const errors: Errors = {}

  if (!form.name.trim()) {
    errors.name = "Ism majburiy"
  } else if (form.name.trim().length < 2) {
    errors.name = "Ism kamida 2 ta harf bo'lishi kerak"
  }

  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Email formati noto'g'ri"
  }

  if (form.phone) {
    const cleaned = form.phone.replace(/\D/g, "")
    if (!/^998\d{9}$/.test(cleaned)) {
      errors.phone = "Telefon raqam +998901234567 formatida bo'lishi kerak"
    }
  }

  if (!form.message.trim()) {
    errors.message = "Xabar majburiy"
  } else if (form.message.trim().length < 10) {
    errors.message = "Xabar kamida 10 ta belgi bo'lishi kerak"
  }

  return errors
}

const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 12)
  if (!digits.startsWith("998")) return digits
  const p1 = digits.slice(0, 3)
  const p2 = digits.slice(3, 5)
  const p3 = digits.slice(5, 8)
  const p4 = digits.slice(8, 10)
  const p5 = digits.slice(10, 12)
  let result = `+${p1}`
  if (p2) result += ` ${p2}`
  if (p3) result += ` ${p3}`
  if (p4) result += ` ${p4}`
  if (p5) result += ` ${p5}`
  return result
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({})
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    const filteredValue = name === "phone" ? formatPhone(value) : value
    const updated = { ...form, [name]: filteredValue }
    setForm(updated)
    if (touched[name as keyof FormState]) {
      setErrors(validate(updated))
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as keyof FormState
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validate(form))
  }

  const send = async () => {
    const allTouched = { name: true, email: true, phone: true, message: true }
    setTouched(allTouched)
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setStatus("sending")

    const text =
      `📬 *Portfolio saytdan yangi xabar!*\n\n` +
      `👤 *Ism:* ${form.name}\n` +
      `📧 *Email:* ${form.email || "ko'rsatilmagan"}\n` +
      `📞 *Telefon:* ${form.phone || "ko'rsatilmagan"}\n\n` +
      `💬 *Xabar:*\n${form.message}`

    try {
      const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "Markdown" }),
      })
      const data = await res.json()
      if (data.ok) {
        setStatus("ok")
        setForm({ name: "", email: "", phone: "", message: "" })
        setTouched({})
        setErrors({})
      } else {
        setStatus("err")
      }
    } catch {
      setStatus("err")
    }
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
      <h3 className="font-syne font-bold text-xl text-slate-100 mb-6">Xabar yuborish</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {/* ISM */}
        <div>
          <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
            ISM <span className="text-teal-400">*</span>
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Ismingiz"
            className={`w-full ${touched.name && errors.name ? "border-red-500/60 focus:border-red-400" : ""}`}
          />
          {touched.name && errors.name && (
            <p className="mt-1 text-xs text-red-400">{errors.name}</p>
          )}
        </div>

        {/* EMAIL */}
        <div>
          <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
            EMAIL
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="email@example.com"
            className={`w-full ${touched.email && errors.email ? "border-red-500/60 focus:border-red-400" : ""}`}
          />
          {touched.email && errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      {/* TELEFON */}
      <div className="mb-4">
        <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
          TELEFON RAQAM
        </label>
        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="+998 90 123 45 67"
          className={`w-full ${touched.phone && errors.phone ? "border-red-500/60 focus:border-red-400" : ""}`}
        />
        {touched.phone && errors.phone && (
          <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
        )}
      </div>

      {/* XABAR */}
      <div className="mb-5">
        <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
          XABAR <span className="text-teal-400">*</span>
        </label>
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Loyiha haqida yozing..."
          className={`w-full ${touched.message && errors.message ? "border-red-500/60 focus:border-red-400" : ""}`}
        />
        {touched.message && errors.message && (
          <p className="mt-1 text-xs text-red-400">{errors.message}</p>
        )}
      </div>

      {status === "ok" && (
        <div className="px-4 py-3 rounded-lg bg-teal-400/10 border border-teal-400/30 text-teal-400 text-sm mb-4">
          ✅ Xabaringiz Telegramga yuborildi! Tez orada javob beraman.
        </div>
      )}
      {status === "err" && (
        <div className="px-4 py-3 rounded-lg bg-orange-400/10 border border-orange-400/30 text-orange-400 text-sm mb-4">
          ❌ Xatolik yuz berdi. Qaytadan urinib ko'ring.
        </div>
      )}

      <button
        onClick={send}
        disabled={status === "sending"}
        className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Yuborilmoqda..." : "Yuborish →"}
      </button>
    </div>
  )
}
