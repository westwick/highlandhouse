import { Heart, Mountain, Users } from "lucide-react";

const values = [
  {
    icon: <Mountain size={24} />,
    title: "Highland Roots",
    description:
      "Our love of coffee runs as deep as the glens. Inspired by the rugged beauty and warm hospitality of the Scottish Highlands, we bring that spirit to every cup we pour.",
  },
  {
    icon: <Heart size={24} />,
    title: "Crafted with Care",
    description:
      "We source beans from roasters who share our passion for quality and sustainability. Every drink is made by hand, to order, because shortcuts aren't in our vocabulary.",
  },
  {
    icon: <Users size={24} />,
    title: "Community First",
    description:
      "We believe a great cup of coffee is even better when shared. From farmers markets to your front door, we're here to build community — one cup at a time.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-section-alt py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-cream sm:text-4xl">
            Our Story
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-cream-muted">
            Born from a stubborn love of good coffee and a deep Scottish
            heritage.
          </p>
        </div>

        <div className="mb-16 grid items-center gap-12 md:grid-cols-2">
          {/* Photo placeholder */}
          <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-border bg-card">
            <div className="text-center text-cream-muted">
              <Mountain size={48} className="mx-auto mb-3 text-amber/40" />
              <p className="text-sm">Photo coming soon</p>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-2xl font-semibold text-cream">
              From the Highlands to Your Cup
            </h3>
            <div className="mt-6 space-y-4 text-cream-muted leading-relaxed">
              <p>
                Highland House Coffee started the way most good things do — with
                a bold idea and a lot of determination. What began as a dream
                over a kitchen-table espresso became a coffee trailer with a
                big heart and a highland cow on the side.
              </p>
              <p>
                We wanted to create something different: a place (on wheels)
                where the coffee is exceptional, the welcome is genuine, and
                nobody rushes you. Whether you&apos;re grabbing a quick Americano
                on the way to work or lingering over a Bonnie Latte at the
                Saturday market, you&apos;re part of the herd.
              </p>
              <p>
                Our name pays homage to the Scottish Highlands — a place known
                for its breathtaking landscapes, fierce independence, and
                legendary hospitality. We carry that spirit in everything we do,
                from the beans we choose to the conversations we have at the
                window.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-xl border border-border bg-card p-8 text-center"
            >
              <div className="mb-4 inline-flex rounded-full bg-amber/10 p-3 text-amber">
                {value.icon}
              </div>
              <h4 className="mb-2 font-heading text-lg font-semibold text-cream">
                {value.title}
              </h4>
              <p className="text-sm leading-relaxed text-cream-muted">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
