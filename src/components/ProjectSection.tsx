"use client";

import { FadeUp, RevealHeading } from "./Reveal";
import { ProjectCard, type ProjectWithImage } from "./Work";

// One card-grid section, used for "Developed at Cloud Dreams" and "Freelance".
export default function ProjectSection({
  id,
  label,
  lines,
  intro,
  projects,
}: {
  id: string;
  label: string;
  lines: [string, string];
  intro: string;
  projects: ProjectWithImage[];
}) {
  return (
    <section id={id} data-build-section data-build-crew="4" aria-labelledby={`${id}-title`} className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div data-build="1" data-build-tool="text">
            <p className="label mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-red" /> {label}
            </p>
            <div id={`${id}-title`}>
              <RevealHeading lines={[lines[0], { text: lines[1], className: "text-red" }]} className="text-[clamp(3.5rem,11vw,10rem)]" />
            </div>
          </div>
          <p data-build="2" data-build-tool="text" className="max-w-sm text-mute md:pb-3 md:text-right">
            {intro}
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <FadeUp as="li" key={p.slug} index={i % 3}>
              <div data-build={3 + i} data-build-tool="frame" className="h-full">
                <ProjectCard project={p} />
              </div>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}
