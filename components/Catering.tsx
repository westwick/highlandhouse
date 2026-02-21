"use client";

import { useState } from "react";
import {
  PartyPopper,
  Send,
  User,
  Mail,
  Calendar,
  MapPin,
  MessageSquare,
  CheckCircle,
} from "lucide-react";

const eventTypes = [
  "Wedding",
  "Corporate Event",
  "Birthday Party",
  "Festival / Market",
  "Private Party",
  "Community Event",
  "Other",
];

export default function Catering() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // Silently fail for now
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="catering" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-cream sm:text-4xl">
            Book the Herd
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-cream-muted">
            Planning a wedding, festival, corporate do, or celebration?
            Highland House Coffee brings the full experience — espresso bar,
            bonnie drinks, and a highland cow logo that&apos;s guaranteed to
            start conversations. Let&apos;s make your event unforgettable.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Benefits */}
          <div className="space-y-6">
            <h3 className="font-heading text-2xl font-semibold text-cream">
              Why Book Us?
            </h3>
            <div className="space-y-4 text-cream-muted leading-relaxed">
              <div className="flex gap-3">
                <PartyPopper size={20} className="mt-1 shrink-0 text-amber" />
                <p>
                  <strong className="text-cream">Full mobile setup</strong> —
                  We bring everything: the trailer, the espresso machine, the
                  beans, and the banter.
                </p>
              </div>
              <div className="flex gap-3">
                <PartyPopper size={20} className="mt-1 shrink-0 text-amber" />
                <p>
                  <strong className="text-cream">Custom menus</strong> —
                  We&apos;ll work with you to create a drinks menu that fits your
                  event&apos;s theme and your guests&apos; tastes.
                </p>
              </div>
              <div className="flex gap-3">
                <PartyPopper size={20} className="mt-1 shrink-0 text-amber" />
                <p>
                  <strong className="text-cream">Flexible packages</strong> —
                  From a two-hour pop-up to an all-day affair, we&apos;ll
                  tailor our service to your needs and budget.
                </p>
              </div>
              <div className="flex gap-3">
                <PartyPopper size={20} className="mt-1 shrink-0 text-amber" />
                <p>
                  <strong className="text-cream">The Highland experience</strong> —
                  Your guests get more than coffee. They get a story, a smile,
                  and a touch of Highland charm.
                </p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-2xl border border-border bg-card p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle size={48} className="mb-4 text-highland-green-light" />
                <h3 className="font-heading text-xl font-semibold text-cream">
                  Message Sent!
                </h3>
                <p className="mt-2 text-cream-muted">
                  Cheers! We&apos;ll be in touch quicker than you can say
                  &ldquo;double-shot oat milk latte.&rdquo;
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-cream">
                    <User size={14} className="text-amber" />
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-cream placeholder:text-cream-muted/50 focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-cream">
                    <Mail size={14} className="text-amber" />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-cream placeholder:text-cream-muted/50 focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-cream">
                      <Calendar size={14} className="text-amber" />
                      Event Date
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      required
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-cream focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-cream">
                      <PartyPopper size={14} className="text-amber" />
                      Event Type
                    </label>
                    <select
                      name="eventType"
                      required
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-cream focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                    >
                      <option value="">Select type</option>
                      {eventTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-cream">
                    <MapPin size={14} className="text-amber" />
                    Event Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-cream placeholder:text-cream-muted/50 focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                    placeholder="Where's the gathering?"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-cream">
                    <MessageSquare size={14} className="text-amber" />
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2.5 text-cream placeholder:text-cream-muted/50 focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                    placeholder="Tell us about your event — expected guests, vibe, any special requests..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber py-3 font-medium text-background transition-colors hover:bg-amber-light disabled:opacity-50"
                >
                  <Send size={16} />
                  {submitting ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
