import ArrowUpRight from "@hugeicons/core-free-icons/ArrowUpRight01Icon";
import { HugeiconsIcon } from "@hugeicons/react";
import { motion } from "motion/react";
import { SectionLink } from "#/components/layouts/section-link";

export default function CTASection() {
  return (
    <section className="relative text-white/90 bg-black/90">
      <div className="container py-10 lg:py-14 2xl:py-20 border-x border-white/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            <h2 className=" lg:border-x border-white/10 text-[12vw] sm:text-[10vw] md:text-[8rem] lg:text-[9rem] xl:text-[11rem] font-black uppercase tracking-tighter leading-none">
              HAVE A PROJECT?
            </h2>
            <div className=" left-0 w-full absolute border-b border-white/10"></div>
            <div className="flex flex-col xl:flex-row items-center justify-between mt-8 xl:-mt-8 relative z-10 border border-white/10">
              <div className="flex flex-col sm:flex-row items-center gap-8 md:gap-12 md:pl-12 lg:pl-24 mb-8 xl:mb-0 w-full xl:w-auto justify-center xl:justify-start">
                <SectionLink
                  section="contact"
                  className=" group w-32 h-32 md:w-36 md:h-36 rounded-full bg-white/10 text-white/90 font-bold flex flex-col items-center justify-center shrink-0"
                >
                  <span className="text-lg md:text-xl tracking-tight">Hire Me</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight}
                    className="w-6 h-6 mt-1 group-hover:rotate-45 transition-all duration-300"
                  />
                </SectionLink>

                <p className="max-w-88 text-sm lg:text-base text-white/60 uppercase tracking-widest leading-loose text-center sm:text-left">
                  WHETHER YOU NEED INTUITIVE UI/UX DESIGN, ROBUST DEVELOPMENT, OR A SEAMLESS BLEND
                  OF BOTH, I'M HERE TO HELP
                </p>
              </div>

              <h2 className="text-[12vw] sm:text-[10vw] md:text-[8rem] lg:text-[9rem] xl:text-[11rem] font-black uppercase tracking-tighter leading-none text-center xl:text-right w-full xl:w-auto">
                LET'S TALK
              </h2>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
