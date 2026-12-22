"use client";
import { motion } from "framer-motion";

const socials = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/Thu.79.non"
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@HabyssTL"
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@shikoliveuwu"
  }
];

export default function About() {
  return (
    <section className="py-28 bg-white text-black">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-2 lg:gap-16">
        
        {/* TEXT */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-extrabold text-primary mb-6">
            ABOUT
          </h2>

          <h3 className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            <span>Luu Tan Loc</span>
            <span className="text-xl font-semibold text-slate-500 sm:text-2xl">/ ShikoFT</span>
            <span className="rounded-full bg-cyan-100 px-3 py-1 text-base font-bold tracking-normal text-cyan-900 sm:text-lg">/Habyss</span>
          </h3>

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
                  px-5 py-2 rounded-full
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






