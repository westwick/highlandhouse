import { Coffee, Sparkles, Snowflake, CupSoda, Plus } from "lucide-react";
import { menuCategories } from "@/lib/menuData";
import type { MenuCategory } from "@/lib/menuData";

const iconMap: Record<string, React.ReactNode> = {
  Coffee: <Coffee size={22} />,
  Sparkles: <Sparkles size={22} />,
  Snowflake: <Snowflake size={22} />,
  CupSoda: <CupSoda size={22} />,
  Plus: <Plus size={22} />,
};

function CategorySection({ category }: { category: MenuCategory }) {
  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <span className="text-amber">{iconMap[category.icon]}</span>
        <h3 className="font-heading text-2xl font-semibold text-cream">
          {category.name}
        </h3>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {category.items.map((item) => (
          <div
            key={item.name}
            className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-border-light hover:bg-card-hover"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h4 className="font-medium text-cream">{item.name}</h4>
                <p className="mt-1 text-sm leading-relaxed text-cream-muted">
                  {item.description}
                </p>
              </div>
              <span className="shrink-0 font-heading text-lg font-semibold text-amber">
                {item.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Menu() {
  return (
    <section id="menu" className="bg-section-alt py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-cream sm:text-4xl">
            The Menu
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-cream-muted">
            From the classic to the couthie — every cup is handcrafted with care.
            Seasonal specials rotate like the Scottish weather, so keep an eye
            on our socials for what&apos;s brewing.
          </p>
        </div>

        <div className="space-y-16">
          {menuCategories.map((category) => (
            <CategorySection key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
