import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import { PROJECTS } from "@/lib/site-data";
import { FadeUp, Stagger, StaggerItem, SectionHeading } from "@/components/motion";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects delivered by minilamisam — coordinated architectural and MEP design, modelled end-to-end in Revit.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="blob right-[-8%] top-[-10%] h-[28rem] w-[28rem] bg-primary/12" />
        <div className="container-site relative">
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects delivered in one coordinated model"
            subtitle="A snapshot of work where architecture, MEP and BIM came together without friction."
          />
        </div>
      </section>

      <section className="section-pad !pt-6">
        <div className="container-site">
          <Stagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <StaggerItem key={p.slug}>
                <article className="glass-card group h-full overflow-hidden">
                  <div className="relative overflow-hidden">
                    <Image
                      src={p.image}
                      alt={`${p.title} — ${p.category} by minilamisam`}
                      width={1200}
                      height={675}
                      className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/70 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-md">
                      {p.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h2 className="text-lg font-bold text-primary">{p.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-accent" /> {p.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-accent" /> {p.year}
                      </span>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeUp className="mt-14">
            <div className="glass rounded-3xl p-10 text-center">
              <h2 className="text-2xl font-bold text-primary">Want your project here?</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                Every project starts with a conversation. Tell us about your building and we'll
                show you what a coordinated Revit workflow looks like.
              </p>
              <Link href="/contact" className="btn-gradient mt-6">
                Start your project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
