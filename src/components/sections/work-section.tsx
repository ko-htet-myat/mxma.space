import { WORK_DATA } from "#/data/works";
import SplitText from "#/components/SplitText";
import { useLenis } from "lenis/react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import { useRef, useState } from "react";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function WorkSection() {
  return (
    <section id="projects" className=" relative  text-black/90 bg-gray-50">
      <div className=" left-0 w-full absolute border-b border-black/10"></div>
      <div className="container py-10 lg:py-14 2xl:py-20 border-x border-black/10">
        <div className=" pb-10">
          <SplitText
            data-cursor-hover
            text="Selected Works"
            tag="h2"
            className="w-fit uppercase text-xl sm:text-2xl md:text-3xl font-extrabold"
            effect="rise"
            splitType="chars"
            delay={30}
            duration={1.25}
            staggerFrom="start"
            trigger="view"
            hoverEffect="lift"
            loop={false}
            loopDelay={1.5}
            mask={false}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="initial"
          />
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-7">
          {WORK_DATA.map((data, index) => (
            <WorkItem key={data.title} data={data} index={index} />
          ))}
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
      </div>
      <div className=" left-0 w-full absolute border-b border-black/10"></div>
    </section>
  );
}

function WorkItem({
  data,
  index,
}: {
  data: (typeof WORK_DATA)[number];
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const dialogActions = useRef<{
    unmount: () => void;
    close: () => void;
  } | null>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const layoutId = `selected-work-${index}`;
  const transition = reducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 340, damping: 38, mass: 0.9 };

  return (
    <LayoutGroup id={layoutId}>
      <Dialog
        open={open}
        actionsRef={dialogActions}
        onOpenChange={(nextOpen, details) => {
          if (nextOpen) {
            lenis?.stop();
          } else {
            details.preventUnmountOnClose();
            popupRef.current?.scrollTo({ top: 0 });
          }
          setOpen(nextOpen);
        }}
        onOpenChangeComplete={(nextOpen) => {
          if (!nextOpen) lenis?.start();
        }}
      >
        <div className="border-x border-b border-black/10 py-7 lg:border-b-0">
          <DialogTrigger
            data-cursor-hover
            className="group block w-full text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange-600"
            aria-label={`View details for ${data.title}`}
          >
            <motion.div
              layoutId={layoutId}
              transition={transition}
              className="mx-auto max-w-sm"
            >
              <Card className="relative w-full border-0 pt-0 shadow-none">
                <motion.div
                  layoutId={`${layoutId}-image`}
                  transition={transition}
                  className="relative aspect-video w-full overflow-hidden"
                >
                  <img
                    src={data.img}
                    alt=""
                    className="h-full w-full object-cover grayscale transition-[filter,transform] duration-500 group-hover:scale-105 group-focus-visible:grayscale-0"
                  />
                </motion.div>
                <CardHeader>
                  <motion.div
                    layoutId={`${layoutId}-title`}
                    transition={transition}
                  >
                    <CardTitle className="line-clamp-2 text-xl font-extralight uppercase 2xl:text-2xl">
                      {data.title}
                    </CardTitle>
                  </motion.div>
                  <span className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-black/50">
                    View project <span aria-hidden="true">↗</span>
                  </span>
                </CardHeader>
              </Card>
            </motion.div>
          </DialogTrigger>
        </div>

        <DialogContent
          ref={popupRef}
          fullscreen
          sharedLayout
          showCloseButton={false}
          className="text-black/90"
        >
          <AnimatePresence
            initial={false}
            onExitComplete={() => dialogActions.current?.unmount()}
          >
            {open && (
              <motion.div
                key={layoutId}
                layoutId={layoutId}
                transition={transition}
                exit={{
                  opacity: 0,
                  transition: {
                    duration: reducedMotion ? 0 : 0.15,
                    delay: reducedMotion ? 0 : 0.3,
                  },
                }}
                className="min-h-dvh bg-gray-50"
              >
                <div className="sticky top-0 z-10 border-b border-black/10 bg-gray-50/95 backdrop-blur-sm">
                  <div className="container flex h-16 items-center justify-between border-x border-black/10 sm:h-20">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                      Selected Works / 0{index + 1}
                    </span>
                    <DialogClose className="inline-flex min-h-11 items-center gap-3 px-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-600">
                      Close{" "}
                      <span
                        aria-hidden="true"
                        className="text-2xl font-light leading-none"
                      >
                        ×
                      </span>
                    </DialogClose>
                  </div>
                </div>

                <div className="container border-x border-black/10 pb-16 sm:pb-24">
                  <div className="grid gap-8 border-b border-black/10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,24rem)] lg:gap-16 lg:py-24">
                    <div>
                      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-black/50">
                        Project / 0{index + 1}
                      </p>
                      <motion.div
                        layoutId={`${layoutId}-title`}
                        transition={transition}
                      >
                        <DialogTitle className="max-w-4xl text-4xl font-extralight uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                          {data.title}
                        </DialogTitle>
                      </motion.div>
                    </div>
                    <DialogDescription className="self-end text-base leading-relaxed text-black/65 sm:text-lg">
                      {data.content}
                    </DialogDescription>
                  </div>

                  <motion.div
                    layoutId={`${layoutId}-image`}
                    transition={transition}
                    className="py-6 sm:py-10"
                  >
                    <img
                      src={data.img}
                      alt={`${data.title} project preview`}
                      className="mx-auto grayscale block max-h-[75vh] w-full object-contain"
                    />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </LayoutGroup>
  );
}
