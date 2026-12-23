"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "@/lib/content";
import { links, site } from "@/lib/site";
import { Magnetic } from "./Magnetic";

const topics = [...services.map(({ id, title }) => ({ id, title })), { id: "unsure", title: "I’m not sure yet" }];
const times = ["Any time", "Morning", "Afternoon", "Evening"];

type Errors = { name?: string; phone?: string };

function validate(name: string, phone: string): Errors {
  const errors: Errors = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  const digits = phone.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
    errors.phone = "Please enter a phone number with at least 10 digits.";
  }
  return errors;
}

function compose(data: FormData) {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const topic = topics.find(({ id }) => id === value("topic"));
  const lines = [
    "Hello, I would like to ask about an appointment.",
    "",
    `Name: ${value("name")}`,
    `Phone: ${value("phone")}`,
  ];
  if (topic) lines.push(`About: ${topic.title}`);
  lines.push(`Preferred time: ${value("time")}`);
  if (value("message")) lines.push(`Message: ${value("message")}`);
  return lines.join("\n");
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <m.p
          id={id}
          className="overflow-hidden text-base font-medium text-[#8a261e]"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span className="block pt-1.5">{message}</span>
        </m.p>
      )}
    </AnimatePresence>
  );
}

export function EnquiryForm() {
  const [topic, setTopic] = useState("unsure");
  const [errors, setErrors] = useState<Errors>({});
  const [chatUrl, setChatUrl] = useState<string | null>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);

  // "Ask about…" links on the service cards choose the matching topic here.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.<HTMLElement>("[data-service]");
      if (!link?.dataset.service) return;
      setTopic(link.dataset.service);
      setChatUrl(null);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (chatUrl) confirmation.current?.focus({ preventScroll: true });
  }, [chatUrl]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(String(data.get("name")).trim(), String(data.get("phone")).trim());
    setErrors(found);
    const firstInvalid = found.name ? "name" : found.phone ? "phone" : null;
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const url = links.whatsapp(compose(data));
    window.open(url, "_blank", "noopener");
    setChatUrl(url);
  };

  if (chatUrl) {
    return (
      <m.div className="mt-9" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h3 ref={confirmation} tabIndex={-1} className="display-md outline-none">
          One last step: press send in WhatsApp
        </h3>
        <p className="mt-4 max-w-[44ch]">
          Your message is written and waiting in the chat. The clinic only receives it once you send
          it there. If WhatsApp did not open, use the button below or call {site.phoneDisplay}.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={chatUrl} target="_blank" rel="noopener" className="btn btn-dark">
            Open WhatsApp
          </a>
          <a href={links.call} className="btn btn-line">
            Call instead
          </a>
          <button type="button" className="link px-3 font-semibold" onClick={() => setChatUrl(null)}>
            Start again
          </button>
        </div>
      </m.div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="mt-8 space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-semibold">Your name</label>
          <input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className="field" />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="phone" className="font-semibold">Phone number</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} className="field" />
          <FieldError id="phone-error" message={errors.phone} />
        </div>
      </div>

      <fieldset>
        <legend className="font-semibold">What would you like help with?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map(({ id, title }) => (
            <label
              key={id}
              className="cursor-pointer rounded-full border border-ink/35 px-4 py-2 text-[1.05rem] transition-colors duration-400 hover:border-ink has-checked:border-sage-deep has-checked:bg-sage-deep has-checked:text-ivory has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-rose-deep"
            >
              <input type="radio" name="topic" value={id} checked={topic === id} onChange={() => setTopic(id)} className="sr-only" />
              {title}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-7 sm:grid-cols-[2fr_3fr]">
        <div>
          <label htmlFor="time" className="font-semibold">Best time for you</label>
          <select id="time" name="time" className="field">
            {times.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="message" className="font-semibold">Anything to add (optional)</label>
          <textarea id="message" name="message" rows={1} maxLength={600} className="field field-sizing-content resize-none" />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">
        <Magnetic>
          <button type="submit" className="btn btn-dark">Continue in WhatsApp</button>
        </Magnetic>
        <p className="max-w-[30ch] text-base leading-snug">
          This website does not store what you write here.
        </p>
      </div>
    </form>
  );
}
