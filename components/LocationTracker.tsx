import { MapPin, Clock, Instagram } from "lucide-react";
import { weeklySchedule } from "@/lib/locationData";

export default function LocationTracker() {
  return (
    <section id="find-us" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-cream sm:text-4xl">
            Find the Herd
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-cream-muted">
            We roam the land so you don&apos;t have to go far for a proper cup.
            Here&apos;s where we&apos;ll be parked this week — rain or shine,
            hail or Highland mist.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {weeklySchedule.map((day) => (
            <div
              key={day.day}
              className={`rounded-xl border p-6 transition-all ${
                day.isOff
                  ? "border-border bg-card/50 opacity-60"
                  : "border-border bg-card hover:border-amber/30 hover:bg-card-hover"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-heading text-lg font-bold text-amber">
                  {day.day}
                </span>
                {day.isOff && (
                  <span className="rounded-full bg-border px-3 py-0.5 text-xs text-cream-muted">
                    Closed
                  </span>
                )}
              </div>

              <h4 className="mb-2 font-medium text-cream">{day.location}</h4>

              <div className="flex items-start gap-2 text-sm text-cream-muted">
                <MapPin size={14} className="mt-0.5 shrink-0 text-amber/70" />
                <span>{day.address}</span>
              </div>

              {!day.isOff && (
                <div className="mt-2 flex items-center gap-2 text-sm text-cream-muted">
                  <Clock size={14} className="shrink-0 text-amber/70" />
                  <span>{day.hours}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-amber/20 bg-amber/5 p-6 text-center">
          <div className="flex items-center justify-center gap-2 text-amber">
            <Instagram size={18} />
            <span className="font-medium">Follow us for real-time updates</span>
          </div>
          <p className="mt-2 text-sm text-cream-muted">
            Weather, festivals, and the occasional whim of a highland cow can
            change our plans. Follow us on social media for the latest location
            updates and pop-up appearances.
          </p>
        </div>
      </div>
    </section>
  );
}
