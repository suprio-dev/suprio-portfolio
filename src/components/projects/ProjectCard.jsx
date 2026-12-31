import { motion } from "motion/react";
import { useState } from "react";
import Button from "../ui/Button.jsx";
import TiltFrame from "./TiltFrame.jsx";
import { FaGithub } from "react-icons/fa6";

const PREVIEW_COUNT = 6;

export default function ProjectCard({ project, reverse }) {
  const {
    name,
    type,
    description,
    highlights,
    stack,
    image,
    repoUrl,
    liveUrl,
  } = project;
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? highlights : highlights.slice(0, PREVIEW_COUNT);

  return (
    <article className="grid items-center gap-10 lg:grid-cols-2">
      <TiltFrame
        image={image}
        name={name}
        className={reverse ? "lg:order-2" : ""}
      />

      <div className="min-w-0">
        <p className="text-sm text-violet">{type}</p>
        <h3 className="mt-2 text-3xl font-bold">{name}</h3>
        <p className="mt-4 leading-relaxed text-muted">{description}</p>

        <ul className="mt-6 grid list-disc gap-x-6 gap-y-2 pl-5 text-sm marker:text-blue sm:grid-cols-2">
          {visible.map((highlight) => (
            <motion.li
              key={highlight}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {highlight}
            </motion.li>
          ))}
        </ul>

        {highlights.length > PREVIEW_COUNT && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="mt-2 min-h-11 text-sm font-semibold text-blue hover:underline"
          >
            {expanded
              ? "Show fewer features"
              : `Show all ${highlights.length} features`}
          </button>
        )}

        <ul
          className="mt-5 flex flex-wrap gap-2"
          aria-label="Technologies used"
        >
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line px-2.5 py-1 text-xs text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={liveUrl}>Live demo ↗</Button>
          <Button href={repoUrl} variant="secondary">
            <FaGithub className="size-5 text-violet" aria-hidden="true" />
            EventSphere-Frontend
          </Button>
        </div>
      </div>
    </article>
  );
}
