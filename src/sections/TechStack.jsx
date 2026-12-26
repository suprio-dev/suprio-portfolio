import { motion } from "motion/react";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { techStack } from "../data/techStack.js";
import TechSphere from '../components/ui/TechSphere.jsx'

export default function TechStack() {
  return (
    <section id="stack" className="border-t border-line py-24">
      <div className="container-page">
        <SectionHeading
          title="Tech stack"
          description="The tools I build with, and what I’m learning next."
        />
        <TechSphere />
        <div className="divide-y divide-line">
          {techStack.map(({ title, note, items }) => (
            <Reveal
              key={title}
              className="grid gap-4 py-7 md:grid-cols-[14rem_1fr]"
            >
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                {note && <p className="mt-1 text-sm text-violet">{note}</p>}
              </div>
              <ul className="flex flex-wrap gap-3">
                {items.map(({ name, icon: Icon }) => (
                  <motion.li
                    key={name}
                    whileHover={{ y: -4 }}
                    className="group flex items-center gap-2.5 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-medium transition-colors hover:border-blue"
                  >
                    <Icon
                      className="size-5 text-muted transition-colors group-hover:text-blue"
                      aria-hidden="true"
                    />
                    {name}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
