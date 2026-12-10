import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { lazy, Suspense } from "react";

import appCss from "../styles.css?url";
import "lenis/dist/lenis.css";
import NotFound from "#/pages/not-found";
import Header from "#/components/layouts/header";
import { SmoothScroll } from "#/components/animations/smooth-scroll";
import Footer from "#/components/layouts/footer";
import { ScrollToTop } from "#/components/animations/scroll-to-top";
import { useMediaQuery } from "#/lib/use-media-query";

const CustomCursor = lazy(() => import("#/components/animations/custom-cursor"));
const customCursorQuery =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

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
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const showCustomCursor = useMediaQuery(customCursorQuery);

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {showCustomCursor && (
          <Suspense fallback={null}>
            <CustomCursor />
          </Suspense>
        )}
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </SmoothScroll>
        <TanStackDevtools
          config={{
            position: "bottom-right",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
