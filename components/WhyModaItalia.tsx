import { Landmark, Globe, Lightbulb, Factory, Leaf } from "lucide-react";

const reasons = [
  {
    icon: Landmark,
    title: "Italian Excellence",
    description: "Authentic Italian design and quality.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Trusted partners worldwide.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Continuous research and trend forecasting.",
  },
  {
    icon: Factory,
    title: "Manufacturing Focus",
    description: "Solutions tailored for manufacturers.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Committed to a more sustainable future.",
  },
];

export default function WhyModaItalia() {
  return (
    <section className="bg-brand-cream/60">
      <div className="max-w-content mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="mb-10">
          <h2 className="font-serif text-3xl md:text-4xl text-brand-black mb-2">
            Why
            <br />
            Moda Italia?
          </h2>
          <span className="block w-10 h-0.5 bg-brand-orange" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div key={title}>
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-orange-dark mb-4">
                <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="font-medium text-brand-black mb-1 text-sm">
                {title}
              </h3>
              <p className="text-sm text-black/60 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}