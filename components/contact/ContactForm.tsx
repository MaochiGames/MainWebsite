"use client"

import { useEffect, useRef } from "react"
import { useFormState, useFormStatus } from "react-dom"
import { ArrowUpRight } from "lucide-react"
import { sendContactEmail } from "@/app/contact/api/contactroute"

const initialState = { status: "idle" as const, message: "" }

const labelClass = "block font-semibold"
const fieldClass =
  "mt-1 block w-full rounded-none border-0 border-b border-ink/50 bg-transparent py-3 text-lg text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink/60 hover:border-ink focus:border-ink focus:shadow-[0_2px_0_#090a0a]"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="group flex h-[62px] w-[229px] items-center justify-center gap-4 bg-ink font-action text-2xl uppercase text-paper transition-colors [clip-path:polygon(17px_0,100%_0,calc(100%-17px)_100%,0_100%)] hover:bg-lime hover:text-ink focus-visible:bg-lime focus-visible:text-ink disabled:pointer-events-none disabled:opacity-70"
    >
      {pending ? (
        "Sending..."
      ) : (
        <>
          Let&rsquo;s talk
          <ArrowUpRight size={24} className="text-lime group-hover:text-ink group-focus-visible:text-ink" />
        </>
      )}
    </button>
  )
}

export function ContactForm() {
  const [state, formAction] = useFormState(sendContactEmail, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  // Empty the fields once the message has been sent. On an error they keep their text so it can be resent.
  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset()
    }
  }, [state])

  return (
    // The lime card sits 13px behind the paper one, and both have the same cut corners.
    <div className="relative pb-[13px] pr-[13px]">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[13px] right-0 top-[13px] bg-lime [clip-path:polygon(0_0,calc(100%-58px)_0,100%_58px,100%_100%,36px_100%,0_calc(100%-36px))]"
      />
      <div className="relative bg-paper px-6 pb-9 pt-11 text-ink [clip-path:polygon(0_0,calc(100%-58px)_0,100%_58px,100%_100%,36px_100%,0_calc(100%-36px))] sm:px-[53px]">
        <span
          aria-hidden="true"
          className="absolute left-[45px] top-0 h-[9px] w-[100px] bg-ink [clip-path:polygon(7px_0,100%_0,calc(100%-7px)_100%,0_100%)]"
        />
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-heading text-[clamp(2.5rem,4vw,52px)] uppercase leading-none">Get in touch</h2>
          <svg width="42" height="20" viewBox="0 0 42 20" aria-hidden="true" className="mr-4 hidden shrink-0 min-[400px]:block">
            {[0, 14, 28].map((x) => (
              <path key={x} d="M8 0H14L6 20H0L8 0Z" transform={`translate(${x} 0)`} fill="#090a0a" />
            ))}
          </svg>
        </div>
        <p className="mt-4 text-sm text-ink/70">* Required fields</p>

        <form ref={formRef} name="contact" action={formAction} className="mt-8 space-y-8">
          <div>
            <label htmlFor="name" className={labelClass}>
              Name *
            </label>
            <input id="name" name="name" type="text" autoComplete="name" required placeholder="Your name" className={fieldClass} />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="message" className={labelClass}>
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Tell us about your project or ask a question."
              className={`${fieldClass} min-h-[122px] resize-y`}
            />
          </div>
          <div className="flex flex-col gap-5 sm:-ml-[11px]">
            <p
              role="status"
              className={`font-medium empty:hidden sm:ml-[11px] ${
                state.status === "error" ? "text-red-700" : "border-l-4 border-lime pl-3"
              }`}
            >
              {state.message}
            </p>
            <SubmitButton />
          </div>
        </form>
      </div>
    </div>
  )
}
