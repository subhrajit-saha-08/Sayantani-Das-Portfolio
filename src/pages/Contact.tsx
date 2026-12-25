import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Linkedin } from "../components/Social";
import { SITE } from "../data";
import { PageBanner } from "../components/Layout";

const field =
  "w-full rounded-2xl border border-blush-deep bg-white px-5 py-3.5 text-sm outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20";

const WEB3FORMS_KEY = "9c107077-3cde-4a1c-ad9a-83e9d8594a9f";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) {
      setSending(false);
      return;
    }
    const service = String(data.get("service") || "Portfolio Inquiry");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: `${SITE.name} Portfolio`,
          subject: `New Inquiry: ${service}`,
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone") || "Not provided",
          service,
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (json.success) {
        form.reset();
        setSent(true);
      } else {
        setError(json.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection or email directly.");
    } finally {
      setSending(false);
    }
  };

  const info = [
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s+/g, "")}` },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/sayantani-das-55a9b888", href: SITE.linkedin, external: true },
    { icon: MapPin, label: "Location", value: SITE.location },
  ];

  return (
    <div className="page-enter">
      <PageBanner
        eyebrow="Say hello"
        title="Get in Touch"
        text="Have a project or an idea? Send me a message and I'll reply within 24 hours."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-5">
        <div className="space-y-5 md:col-span-2">
          {info.map((i) => (
            <div key={i.label} className="flex items-center gap-4 rounded-2xl bg-blush p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-rose shadow-sm">
                <i.icon size={20} />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-widest text-mute">{i.label}</p>
                {i.href ? (
                  <a
                    href={i.href}
                    target={i.external ? "_blank" : undefined}
                    rel={i.external ? "noopener noreferrer" : undefined}
                    className="break-words font-medium text-plum transition hover:text-rose"
                  >
                    {i.value}
                  </a>
                ) : (
                  <p className="break-words font-medium text-plum">{i.value}</p>
                )}
              </div>
            </div>
          ))}
          <div className="rounded-2xl bg-plum p-6 text-white">
            <p className="font-serif text-xl italic">"Let's turn your ideas into content that connects."</p>
          </div>
        </div>

        <div className="rounded-3xl border border-blush-deep bg-white p-6 shadow-xl shadow-plum/5 sm:p-10 md:col-span-3">
          {sent ? (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
              <CheckCircle2 size={56} className="text-rose" />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-plum">Thank you!</h3>
              <p className="mt-2 max-w-xs text-mute">Your message has been sent. I'll get back to you soon.</p>
              <button onClick={() => setSent(false)} className="mt-6 text-sm font-medium text-rose underline">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-plum">
                  Your Name *
                  <input name="name" required className={field + " mt-2 font-normal"} placeholder="Jane Doe" />
                </label>
                <label className="block text-sm font-medium text-plum">
                  Your Email *
                  <input name="email" required type="email" className={field + " mt-2 font-normal"} placeholder="jane@email.com" />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-plum">
                  Phone
                  <input name="phone" type="tel" className={field + " mt-2 font-normal"} placeholder="+91 ..." />
                </label>
                <label className="block text-sm font-medium text-plum">
                  Subject
                  <select name="service" className={field + " mt-2 font-normal"} defaultValue="SEO Content Writing">
                    <option>SEO Content Writing</option>
                    <option>Technical Content Writing</option>
                    <option>Copywriting</option>
                    <option>Social Media Content Writing</option>
                    <option>Content Strategy & Planning</option>
                    <option>Content Editing & Optimisation</option>
                    <option>Something else</option>
                  </select>
                </label>
              </div>
              <label className="block text-sm font-medium text-plum">
                Your Message *
                <textarea
                  name="message"
                  required
                  rows={5}
                  className={field + " mt-2 resize-none font-normal"}
                  placeholder="Tell me about your project..."
                />
              </label>
              {error && (
                <p className="rounded-xl bg-blush px-4 py-2.5 text-sm text-rose-dark">{error}</p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-plum py-3.5 font-medium text-white shadow-md shadow-plum/20 transition hover:bg-rose disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"} <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
