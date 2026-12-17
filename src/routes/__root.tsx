import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import primaryFont from "@fontsource-variable/google-sans-flex/files/google-sans-flex-latin-wght-normal.woff2?url";

import "../styles.css";
import NotFound from "#/pages/not-found";
import Header from "#/components/layouts/header";
import { SmoothScroll } from "#/components/animations/smooth-scroll";
import Footer from "#/components/layouts/footer";
import { ScrollToTop } from "#/components/animations/scroll-to-top";
import { PointerCursor } from "#/components/animations/pointer-cursor";

const Devtools = import.meta.env.DEV ? lazy(() => import("#/components/devtools")) : null;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Htet Myat Aung | Frontend Engineer",
      },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico" },
      {
        rel: "preload",
        href: primaryFont,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <PointerCursor />
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </SmoothScroll>
        {Devtools && (
          <Suspense fallback={null}>
            <Devtools />
          </Suspense>
        )}
        <Scripts />
      </body>
    </html>
  );
}
