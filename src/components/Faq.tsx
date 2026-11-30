import { Plus } from "lucide-react";
import { faq } from "@/data/faq";

// Native <details>: works without JS, keyboard accessible, and the answers stay in the HTML for crawlers.
export default function Faq() {
  return (
    <section id="faq" data-build-section aria-labelledby="faq-title" className="border-t border-line py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div data-build="1" data-build-tool="text" className="lg:col-span-4">
          <p className="label mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-red" /> FAQ
          </p>
          <h2 id="faq-title" className="display text-[clamp(3rem,8vw,6rem)] leading-[0.9] text-paper">
            Questions, <span className="text-red">answered.</span>
          </h2>
        </div>
        <ul className="border-t border-line lg:col-span-8">
          {faq.map((f, i) => (
            <li key={f.q} data-build={i + 2} data-build-tool="text" className="border-b border-line">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg text-paper transition-colors hover:text-red-hot [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <Plus size={20} aria-hidden="true" className="shrink-0 text-red transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="pb-6 pr-10 leading-relaxed text-mute">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
