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
import brandSystemCss from "../legacy/Styles/BrandSystem.css?url";
import { pageAppearance } from "../lib/page-appearance";
import adminCss from "../legacy/Styles/Admin.css?url";
import { Navbar, Footer } from "../components/portal2/Chrome";
import pilotCss from "../components/portal2/portal.css?url";
import { AuthProvider } from "../lib/auth-context";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="lf-feedback">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página não existe ou não está disponível. Explore os serviços, projetos e cursos da
          LeFul.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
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
    <div className="lf-feedback">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Não foi possível abrir esta página
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Tente novamente ou volte ao início para continuar explorando a LeFul.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Voltar ao início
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
      { title: "LeFul — Design, Tecnologia e Educação" },
      {
        name: "description",
        content: "LeFul: uma casa de projetos que integra Design, Tecnologia e Educação.",
      },
      { name: "author", content: "LeFul" },
      { property: "og:title", content: "LeFul — Design, Tecnologia e Educação" },
      {
        property: "og:description",
        content: "LeFul: uma casa de projetos que integra Design, Tecnologia e Educação.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@300;400;500;600;700&family=Montserrat:wght@700&family=Open+Sans&family=Roboto:wght@700&family=Source+Sans+Pro&display=swap",
      },
      { rel: "stylesheet", href: bootstrapCss },
      { rel: "stylesheet", href: globalCss },
      { rel: "stylesheet", href: a11yCss },
      { rel: "stylesheet", href: adminCss },
      { rel: "stylesheet", href: brandPagesCss },
      { rel: "stylesheet", href: brandSystemCss },
      { rel: "stylesheet", href: pilotCss },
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
        {/* Shared navigation, outlet and notifications belong to the root layout. */}
        <div style={{ overflowX: "hidden" }}>
          <a href="#conteudo" className="skip-link">
            Pular para o conteúdo principal
          </a>
          <Navbar />
          <div
            id="conteudo"
            className={pageAppearance(pathname)}
            data-page={pathname}
            tabIndex={-1}
          >
            <Outlet />
          </div>
          <Footer />
          <Toaster />
        </div>
      </AuthProvider>
    </QueryClientProvider>
  );
}
