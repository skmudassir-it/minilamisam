import Image from "next/image";
import type { Metadata } from "next";
import { Users, Target, HeartHandshake, Landmark, Wrench, Boxes } from "lucide-react";
import { FadeUp, Stagger, StaggerItem, SectionHeading } from "@/components/motion";

export const metadata: Metadata = {
  title: "About",
  description:
    "minilamisam is an architectural and MEP engineering studio that delivers every project through a single coordinated Revit model — the perfect triangle of owner, architect and builder.",
};

const VALUES = [
  {
    icon: Target,
    title: "Precision",
    text: "Every wall, duct and conduit lives in the model — nothing is left to guesswork on site.",
  },
  {
    icon: HeartHandshake,
    title: "Collaboration",
    text: "We hold the triangle: owner, architect and builder always see the same truth.",
  },
  {
    icon: Users,
    title: "People first",
    text: "Buildings are for people. We design for comfort, efficiency and the way spaces are actually used.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="blob left-[-8%] top-[-5%] h-[30rem] w-[30rem] bg-accent/15" />
        <div className="container-site relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <FadeUp>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">About us</p>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
                The perfect triangle of <span className="text-accent">collaboration</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                minilamisam is an architecture and MEP engineering studio built on one conviction:
                great buildings happen when owners, architects and builders work from a single,
                coordinated model.
              </p>
            </FadeUp>
            <FadeUp delay={0.24}>
              <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                We design in Revit from the very first sketch. Architecture and engineering live in
                the same intelligent model, so coordination happens in the office — not on the
                construction site. The result: fewer clashes, faster documents, and a digital twin
                of your building for the rest of its life.
              </p>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <div className="relative overflow-hidden rounded-3xl border border-white/70 shadow-[0_24px_80px_rgba(30,58,95,0.18)]">
              <Image
                src="/images/project-3.jpg"
                alt="Sustainable community building designed by minilamisam"
                width={1200}
                height={675}
                className="h-[24rem] w-full object-cover"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="section-pad !pt-10">
        <div className="container-site">
          <SectionHeading
            eyebrow="What we believe"
            title="Values that shape every model"
          />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map((v) => (
              <StaggerItem key={v.title}>
                <div className="glass-card h-full p-7 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#2a5a92] text-white">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-primary">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-pad !pt-10">
        <div className="container-site">
          <SectionHeading
            eyebrow="How we work"
            title="One model from day one"
          />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Landmark, step: "01", title: "Design together", text: "Architecture and MEP start in one Revit model — no silos, no handoff gaps." },
              { icon: Boxes, step: "02", title: "Coordinate continuously", text: "Federated models and clash detection keep every discipline aligned as the design grows." },
              { icon: Wrench, step: "03", title: "Deliver constructibly", text: "Builders receive coordinated models and documents — and owners get a living digital twin." },
            ].map((s) => (
              <StaggerItem key={s.step}>
                <div className="glass-card h-full p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/15 bg-white/60 text-primary">
                      <s.icon className="h-6 w-6" />
                    </span>
                    <span className="text-4xl font-extrabold text-primary/10">{s.step}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-primary">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
