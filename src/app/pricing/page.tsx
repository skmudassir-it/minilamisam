import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, Landmark, Wrench, Boxes, Sparkles } from "lucide-react";
import { FadeUp, Stagger, StaggerItem, SectionHeading } from "@/components/motion";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for architectural design, MEP engineering and BIM/Revit services from minilamisam.",
};

const PLANS = [
  {
    name: "Consult",
    icon: Sparkles,
    price: "From $450",
    unit: "per consultation",
    desc: "For owners and builders who need expert guidance before committing.",
    features: [
      "30–60 min expert consultation",
      "Project feasibility review",
      "Revit model health check",
      "Written recommendations",
    ],
    cta: "Book a consultation",
    featured: false,
  },
  {
    name: "Design & MEP",
    icon: Wrench,
    price: "From $2,900",
    unit: "per project",
    desc: "Architectural design + MEP engineering in one coordinated Revit model.",
    features: [
      "Concept & schematic design",
      "HVAC, electrical & plumbing design",
      "Coordinated Revit model (LOD 300)",
      "Permit drawing sets",
      "2 revision rounds included",
    ],
    cta: "Get a quote",
    featured: true,
  },
  {
    name: "BIM & Coordination",
    icon: Boxes,
    price: "From $1,800",
    unit: "per project",
    desc: "Take your existing design and make it clash-free and constructible.",
    features: [
      "Revit modeling (arch + MEP)",
      "Federated model coordination",
      "Clash detection & reports",
      "Shop drawing review",
      "As-built model delivery",
    ],
    cta: "Request BIM service",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="blob left-[-8%] top-[-10%] h-[28rem] w-[28rem] bg-accent/15" />
        <div className="container-site relative">
          <SectionHeading
            eyebrow="Pricing"
            title="Clear pricing, no surprises"
            subtitle="Every engagement is scoped from the model — you pay for defined deliverables, and revisions are tracked transparently."
          />
        </div>
      </section>

      <section className="section-pad !pt-6">
        <div className="container-site">
          <Stagger className="grid gap-6 lg:grid-cols-3">
            {PLANS.map((p) => (
              <StaggerItem key={p.name}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl p-8 transition-all duration-300 ${
                    p.featured
                      ? "bg-gradient-to-br from-primary via-[#244b7a] to-[#2a5a92] text-white shadow-2xl shadow-primary/30 lg:-translate-y-3"
                      : "glass-card"
                  }`}
                >
                  {p.featured ? (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                      Most popular
                    </span>
                  ) : null}
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      p.featured
                        ? "bg-white/15 text-white"
                        : "bg-gradient-to-br from-primary to-[#2a5a92] text-white shadow-md shadow-primary/25"
                    }`}
                  >
                    <p.icon className="h-6 w-6" />
                  </span>
                  <h2 className={`mt-5 text-xl font-bold ${p.featured ? "text-white" : "text-primary"}`}>
                    {p.name}
                  </h2>
                  <p className={`mt-1 text-sm ${p.featured ? "text-white/75" : "text-muted-foreground"}`}>
                    {p.desc}
                  </p>
                  <div className="mt-6">
                    <span className={`text-4xl font-extrabold ${p.featured ? "text-white" : "text-primary"}`}>
                      {p.price}
                    </span>
                    <span className={`ml-2 text-sm ${p.featured ? "text-white/70" : "text-muted-foreground"}`}>
                      {p.unit}
                    </span>
                  </div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            p.featured ? "bg-accent/90 text-white" : "bg-accent/15 text-accent"
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span className={p.featured ? "text-white/90" : "text-foreground"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={
                      p.featured
                        ? "mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary shadow-lg transition-all hover:bg-amber-50 active:scale-[0.98]"
                        : "btn-glass mt-8 w-full"
                    }
                  >
                    {p.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeUp className="mt-12">
            <div className="glass flex flex-col items-center justify-between gap-6 rounded-3xl p-8 md:flex-row">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#2a5a92] text-white">
                  <Landmark className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-bold text-primary">Custom engagement?</h3>
                  <p className="text-sm text-muted-foreground">
                    Multi-year programs, design-build support and retainer models available.
                  </p>
                </div>
              </div>
              <Link href="/contact" className="btn-gradient shrink-0">
                Talk to us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
