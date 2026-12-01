import { projects } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <SectionHeading eyebrow="Selected projects" title="Work we have completed" />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={index} delay={index * 100}>
            <article className="group h-full overflow-hidden rounded-3xl border border-line bg-white">
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt="Completed solar inverter and battery installation"
                  className="h-64 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="mb-1 font-heading text-xl font-semibold text-ink">{project.title}</h3>
                <p className="text-sm text-muted">{project.location}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-[13px] text-muted">
                  <div>
                    <dt>System</dt>
                    <dd className="font-semibold text-[#14202E]">{project.system}</dd>
                  </div>
                  <div>
                    <dt>Property</dt>
                    <dd className="font-semibold text-[#14202E]">{project.property}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
