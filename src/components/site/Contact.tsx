import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Fields = "name" | "email" | "message";
const EMPTY: Record<Fields, string> = { name: "", email: "", message: "" };

const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const fieldClass =
  "h-auto rounded-md border-input bg-secondary/60 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary";

export function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [failed, setFailed] = useState(false);
  const send = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: send });

  const set = (field: Fields) => (event: { target: { value: string } }) =>
    setValues((prev) => ({ ...prev, [field]: event.target.value }));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (mutation.isPending) return;
    setFailed(false);
    const parsed = contactSchema.safeParse({ ...values, trap });
    if (!parsed.success) {
      const next: Partial<Record<Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (result) => {
          if (result.ok) setValues(EMPTY);
          else setFailed(true);
        },
        onError: () => setFailed(true),
      },
    );
  };

  const sent = mutation.isSuccess && mutation.data.ok && !failed;

  return (
    <section id="contact" className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="04" label="Contact" title="Let's build something remarkable." />
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal delay={100}>
            <p className="max-w-md text-lg text-muted-foreground">
              Tell us about your idea. Send a message with the form, or chat with us directly on
              WhatsApp.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-primary/50 px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-foreground transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:glow-bronze"
            >
              <MessageCircle className="size-5 text-primary" aria-hidden />
              Chat on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={200}>
            {sent ? (
              <div
                role="status"
                className="flex flex-col items-start gap-4 rounded-xl border border-primary/40 bg-card p-8"
              >
                <CheckCircle2 className="size-10 text-primary" aria-hidden />
                <h3 className="font-display text-2xl font-extrabold uppercase">Message sent</h3>
                <p className="text-muted-foreground">Thank you — your message has reached us.</p>
                <button
                  type="button"
                  onClick={() => mutation.reset()}
                  className="text-sm font-semibold uppercase tracking-widest text-primary underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="space-y-6 rounded-xl border border-border bg-card p-6 sm:p-8"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      maxLength={100}
                      value={values.name}
                      onChange={set("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      placeholder="Your name"
                      className={fieldClass}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="text-sm text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={255}
                      value={values.email}
                      onChange={set("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      placeholder="you@example.com"
                      className={fieldClass}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="text-sm text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={2000}
                    value={values.message}
                    onChange={set("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    placeholder="Tell us about your project"
                    className={fieldClass}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-sm text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>
                {/* Hidden from people; bots that fill it are not emailed on. */}
                <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                  <label>
                    Company website
                    <input
                      type="text"
                      name="company_website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={trap}
                      onChange={(event) => setTrap(event.target.value)}
                    />
                  </label>
                </div>
                {failed && (
                  <p role="alert" className="text-sm text-destructive">
                    Your message could not be sent. Please try again, or reach us on WhatsApp.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="glow-bronze inline-flex w-full items-center justify-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {mutation.isPending ? "Sending…" : "Send Message"}
                  <Send className="size-4" aria-hidden />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
