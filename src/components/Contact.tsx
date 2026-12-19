import { useState, type FormEvent } from "react";
import { Check, ChevronDown, Copy, Mail, Send, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { brand, contact, emailLinks } from "../content/site";

type FormState = {
  name: string;
  email: string;
  type: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const inputBase =
  "w-full rounded-xl border bg-ink-950/55 px-4 py-3.5 text-[0.96rem] text-mist-100 placeholder:text-mist-600 outline-none transition-all duration-300 focus:ring-4";
const inputTone =
  "border-white/10 hover:border-white/20 focus:border-cyan-400/60 focus:ring-cyan-400/[0.14]";
const inputErrorTone = "border-[#ff8a8a]/60 focus:border-[#ff8a8a] focus:ring-[#ff8a8a]/15";

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
    } catch {
      const area = document.createElement("textarea");
      area.value = brand.email;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="E-Mail-Adresse in die Zwischenablage kopieren"
      className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-mist-300 transition-all duration-300 hover:border-cyan-400/50 hover:text-cyan-300"
    >
      {copied ? <Check className="h-[1.05rem] w-[1.05rem] text-cyan-400" strokeWidth={2.6} /> : <Copy className="h-[1.05rem] w-[1.05rem]" />}
    </button>
  );
}

export function Contact() {
  const [values, setValues] = useState<FormState>({
    name: "",
    email: "",
    type: contact.form.types[0],
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);

  const update =
    (key: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [key]: event.target.value }));
      setErrors((e) => ({ ...e, [key]: undefined }));
    };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Bitte gib deinen Namen an.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Bitte gib eine gültige E-Mail-Adresse an.";
    if (values.message.trim().length < 10)
      next.message = "Die Nachricht sollte mindestens 10 Zeichen lang sein.";
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = `Projektanfrage · ${values.type} · ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `E-Mail: ${values.email.trim()}`,
      `Projektart: ${values.type}`,
      "",
      values.message.trim(),
      "",
      "— erstellt über das Kontaktformular auf frameflowmedia.eu",
    ].join("\n");

    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  };

  return (
    <section
      id="kontakt"
      className="section-pad relative overflow-hidden border-t border-white/[0.05]"
      aria-labelledby="contact-heading"
    >
      <div className="bg-grid-faint absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 left-1/2 -z-10 h-[30rem] w-[60rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-cyan-600/[0.13] blur-[160px]"
      />

      <div className="ff-container grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        {/* Left / info */}
        <div>
          <SectionHeading
            index="04"
            eyebrow={contact.eyebrow}
            title={
              <>
                Bereit für <span className="text-gradient-cyan">dein nächstes Projekt?</span>
              </>
            }
            description={contact.subtitle}
          />

          <Reveal delay={220}>
            <a href={emailLinks.project} className="btn btn-primary mt-9 w-full px-8 py-[1.05rem] text-[0.85rem] sm:w-auto">
              {contact.primaryCta}
              <Send className="h-[1.05rem] w-[1.05rem]" strokeWidth={2.4} />
            </a>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur transition-colors duration-300 hover:border-cyan-400/35">
              <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-cyan-500/[0.15] text-cyan-400">
                <Mail className="h-[1.25rem] w-[1.25rem]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[0.6rem] font-bold uppercase tracking-[0.26em] text-mist-500">
                  {contact.emailHint}
                </p>
                <a
                  href={emailLinks.plain}
                  className="mt-0.5 block min-w-0 [overflow-wrap:anywhere] text-[0.98rem] font-semibold leading-snug text-mist-100 transition-colors hover:text-cyan-300 sm:text-[1.06rem]"
                >
                  {brand.email}
                </a>
              </div>
              <CopyEmailButton />
            </div>
          </Reveal>

          <Reveal delay={360}>
            <p className="mt-6 flex items-start gap-3 text-[0.85rem] leading-[1.65] text-mist-500">
              <ShieldCheck className="mt-[2px] h-[1.15rem] w-[1.15rem] flex-none text-cyan-500/90" />
              Die Website setzt kein Tracking und keine Formular-Datenbank ein. Deine Anfrage wird erst in deinem
              E-Mail-Programm zusammengestellt und von dir versendet.
            </p>
          </Reveal>
        </div>

        {/* Right / form */}
        <Reveal delay={160}>
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="contact-form-heading"
            className="ff-card relative overflow-hidden p-7 sm:p-9"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
            />
            <h3 id="contact-form-heading" className="font-display text-[1.4rem] font-extrabold uppercase tracking-[-0.015em] text-white">
              {contact.form.heading}
            </h3>
            <p className="mt-2.5 text-[0.9rem] leading-[1.7] text-mist-400">{contact.form.intro}</p>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-name" className="mb-2 block font-display text-[0.66rem] font-bold uppercase tracking-[0.2em] text-mist-300">
                  {contact.form.nameLabel}
                </label>
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Vor- und Nachname"
                  value={values.name}
                  onChange={update("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "cf-name-error" : undefined}
                  className={`${inputBase} ${errors.name ? inputErrorTone : inputTone}`}
                />
                {errors.name && (
                  <p id="cf-name-error" role="alert" className="mt-2 text-[0.8rem] text-[#ff9a9a]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cf-email" className="mb-2 block font-display text-[0.66rem] font-bold uppercase tracking-[0.2em] text-mist-300">
                  {contact.form.emailLabel}
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@beispiel.de"
                  value={values.email}
                  onChange={update("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "cf-email-error" : undefined}
                  className={`${inputBase} ${errors.email ? inputErrorTone : inputTone}`}
                />
                {errors.email && (
                  <p id="cf-email-error" role="alert" className="mt-2 text-[0.8rem] text-[#ff9a9a]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="cf-type" className="mb-2 block font-display text-[0.66rem] font-bold uppercase tracking-[0.2em] text-mist-300">
                {contact.form.typeLabel}
              </label>
              <div className="relative">
                <select
                  id="cf-type"
                  name="type"
                  value={values.type}
                  onChange={update("type")}
                  className={`${inputBase} ${inputTone} appearance-none pr-11`}
                >
                  {contact.form.types.map((type) => (
                    <option key={type} value={type} className="bg-ink-850 text-mist-100">
                      {type}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-cyan-400" />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="cf-message" className="mb-2 block font-display text-[0.66rem] font-bold uppercase tracking-[0.2em] text-mist-300">
                {contact.form.messageLabel}
              </label>
              <textarea
                id="cf-message"
                name="message"
                rows={5}
                placeholder="Worum geht es? z. B. Podcast-Folge, YouTube-Video oder gewünschte Anzahl an Clips …"
                value={values.message}
                onChange={update("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "cf-message-error" : undefined}
                className={`${inputBase} ${errors.message ? inputErrorTone : inputTone} min-h-[8.5rem] resize-y`}
              />
              {errors.message && (
                <p id="cf-message-error" role="alert" className="mt-2 text-[0.8rem] text-[#ff9a9a]">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary mt-7 w-full py-[1.05rem] text-[0.84rem]">
              {contact.form.submit}
              <Send className="h-[1.05rem] w-[1.05rem]" strokeWidth={2.4} />
            </button>

            {prepared && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/[0.09] p-4"
              >
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-cyan-500/20 text-cyan-300">
                  <Check className="h-4.5 w-4.5" strokeWidth={2.6} />
                </span>
                <p className="text-[0.86rem] leading-[1.6] text-mist-200">
                  <span className="block font-bold text-cyan-200">{contact.form.successTitle}</span>
                  {contact.form.successBody}{" "}
                  <a href={emailLinks.plain} className="font-semibold text-cyan-300 underline-offset-2 hover:underline">
                    {brand.email}
                  </a>
                </p>
              </div>
            )}

            <p className="mt-5 text-[0.78rem] leading-[1.7] text-mist-500">
              Hinweis: Beim Absenden öffnet sich dein E-Mail-Programm – es werden keine Daten an einen Server dieser
              Website gesendet. Die Verarbeitung erfolgt erst durch den Versand der E-Mail an {brand.email}. Mehr in
              der{" "}
              <a
                href="#datenschutz"
                className="text-mist-300 underline decoration-cyan-500/50 underline-offset-2 transition hover:text-cyan-300"
              >
                Datenschutzerklärung
              </a>
              .
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
