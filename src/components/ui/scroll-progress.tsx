export function ScrollProgress() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.75 origin-left bg-linear-to-r from-[#A97CF8] via-[#F38CB8] to-[#FDCC92]"
      style={{ transform: "scaleX(var(--page-scroll-progress, 0))" }}
    />
  );
}
