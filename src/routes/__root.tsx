import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import bootstrapCss from "bootstrap/dist/css/bootstrap.min.css?url";
import globalCss from "../legacy/Styles/global.css?url";
import a11yCss from "../legacy/Styles/a11y-overrides.css?url";
import brandPagesCss from "../legacy/Styles/BrandPages.css?url";
import { pageAppearance } from "../lib/page-appearance";
import adminCss from "../legacy/Styles/Admin.css?url";
import Navbar from "../legacy/components/Navbar.jsx";
import { AuthProvider } from "../lib/auth-context";
import Footer from "../legacy/components/Footer.jsx";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "LeFul — Design e Acessibilidade" },
      { name: "description", content: "LeFul: design centrado no humano, acessibilidade digital e gestão do conhecimento." },
      { name: "author", content: "LeFul" },
      { property: "og:title", content: "LeFul — Design e Acessibilidade" },
      { property: "og:description", content: "LeFul: design centrado no humano, acessibilidade digital e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;700&family=Montserrat:wght@700&family=Open+Sans&family=Roboto:wght@700&family=Source+Sans+Pro&display=swap" },
      { rel: "stylesheet", href: bootstrapCss },
      { rel: "stylesheet", href: globalCss },
      { rel: "stylesheet", href: a11yCss },
      { rel: "stylesheet", href: adminCss },
      { rel: "stylesheet", href: brandPagesCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    // Bootstrap's JS (navbar collapse, dropdowns) touches the DOM, so load it in the browser only.
    void import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {/* Required: nested routes render here. Removing <Outlet />
      <Toaster /> breaks all child routes. */}
        <div style={{ overflowX: "hidden" }}>
          <a href="#conteudo" className="skip-link">Pular para o conteúdo principal</a>
          <Navbar />
          <div id="conteudo" className={pageAppearance(pathname)} data-page={pathname} tabIndex={-1}>
            <Outlet />
          </div>
          <Footer />
        </div>
      </AuthProvider>
    </QueryClientProvider>
  );
}
