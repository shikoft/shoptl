"use client";
import { motion } from "framer-motion";

const socials = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/tanloc.shikoft"
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@HabyssTL"
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@shikoliveuwu"
  },
  { name: "GitHub", url: "https://github.com/shikoft" }
];

export default function About() {
  return (
    <section className="py-28 bg-white text-black">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        
        {/* TEXT */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-sm font-bold tracking-[0.24em] text-cyan-700">
            ABOUT
          </h2>

          <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Luu Tan Loc
          </h3>
          <p className="mb-4 mt-2 text-base font-semibold text-slate-600">
            /ShikoFT <span className="ml-2 text-cyan-700">/Habyss</span>
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            Video Creator / Motion Graphics Designer <br />
            Focus on clean visual, smooth animation and storytelling.
          </p>

          <div className="flex flex-wrap gap-3">
            {socials.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex min-h-10 min-w-24 items-center justify-center rounded-full px-4 py-2
                  border border-primary
                  text-primary
                  hover:bg-primary hover:text-black
                  transition duration-300
                "
              >
                {item.name}
              </a>
            ))}
          </div>
        </motion.div>

        {/* AVATAR */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="
              aspect-square w-72 max-w-full rounded-full md:w-80
              p-1
              bg-primary
              cursor-pointer
            "
          >
            <img
              src="/avatar.png"
              alt="Luu Tan Loc profile avatar"
              className="
                w-full h-full rounded-full
                object-cover
                bg-white
              "
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}






