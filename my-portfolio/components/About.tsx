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
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center px-6">
        
        {/* TEXT */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-extrabold text-primary mb-6">
            ABOUT
          </h2>

          <h3 className="text-2xl font-bold mb-3">
            Luu Tan Loc <span className="font-normal">/ ShikoFT /Habyss</span>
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






