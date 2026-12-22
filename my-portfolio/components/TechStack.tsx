"use client";

import { motion } from "framer-motion";

const groups = [
  {
    title: "Web foundations",
    icon: "m9 6-6 6 6 6m6-12 6 6-6 6",
    technologies: [
      ["HTML", "Page structure"],
      ["CSS", "Layouts and responsive styling"],
      ["JavaScript", "Interface behavior"],
    ],
  },
  {
    title: "Frontend frameworks",
    icon: "m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5",
    technologies: [
      ["React", "Reusable interface components"],
      ["Next.js", "Routing and page rendering"],
      ["Tailwind", "Utility-first styling"],
    ],
  },
  {
    title: "Types & runtime",
    icon: "M3 5h18v14H3z M7 9l3 3-3 3m6 0h4",
    technologies: [
      ["TypeScript", "Type-safe JavaScript"],
      ["Node.js", "JavaScript outside the browser"],
    ],
  },
];

export default function TechStack() {
  return (
    <section id="tech" className="bg-white py-24 text-black">
      <header className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-cyan-500">TECH STACK</h2>
        <p className="mt-3 text-sm text-gray-600 sm:text-base">
          The tools behind my web projects.
        </p>
      </header>

      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
        {groups.map((group) => (
          <motion.article
            key={group.title}
            className="rounded-2xl border border-black/10 border-t-2 border-t-cyan-400 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            viewport={{ once: true }}
          >
            <div className="flex min-h-12 items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-black text-primary">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d={group.icon} />
                </svg>
              </span>
              <h3 className="text-base font-bold leading-tight lg:text-lg">{group.title}</h3>
            </div>

            <ul className="mt-4 divide-y divide-black/10">
              {group.technologies.map(([name, use]) => (
                <li key={name} className="py-3 last:pb-0">
                  <p className="text-sm font-semibold sm:text-base">{name}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-gray-600 sm:text-sm">{use}</p>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
