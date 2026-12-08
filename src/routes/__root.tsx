import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";

import appCss from "../styles.css?url";
import "lenis/dist/lenis.css";
import NotFound from "#/pages/not-found";
import Header from "#/components/layouts/header";
import CustomCursor from "#/components/animations/custom-cursor";
import { SmoothScroll } from "#/components/animations/smooth-scroll";
import Footer from "#/components/layouts/footer";
import Loading from "#/pages/loading";
import { ScrollToTop } from "#/components/animations/scroll-to-top";
import { InitialLoading } from "#/components/animations/initial-loading";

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
  pendingComponent: Loading,
  pendingMinMs: 0,
  pendingMs: 20,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <CustomCursor />
        <SmoothScroll>
          <InitialLoading />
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
