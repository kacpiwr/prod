import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Link, createRootRouteWithContext, useRouter, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { Triangle } from "lucide-react";
const appCss = "/assets/styles-DWomAAoW.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function Navbar() {
  const linkClass = "px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md";
  const activeClass = "text-primary bg-accent";
  return /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-lg", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-card)]", children: /* @__PURE__ */ jsx(Triangle, { className: "h-4 w-4 rotate-180", strokeWidth: 2.5 }) }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col leading-none", children: [
        /* @__PURE__ */ jsx("span", { className: "text-lg font-bold tracking-tight", children: "Nabla" }),
        /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-wider text-muted-foreground", children: "Drop Marketplace" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/",
          className: linkClass,
          activeProps: { className: `${linkClass} ${activeClass}` },
          activeOptions: { exact: true },
          children: "Wyzwania"
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/events",
          className: linkClass,
          activeProps: { className: `${linkClass} ${activeClass}` },
          children: "Wydarzenia"
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/students",
          className: linkClass,
          activeProps: { className: `${linkClass} ${activeClass}` },
          children: "Studenci"
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "hidden sm:block", children: /* @__PURE__ */ jsx("span", { className: "rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground", children: "OMGGS · 2026" }) })
  ] }) });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$3 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Nabla – Drop Marketplace" },
      {
        name: "description",
        content: "Platforma łącząca studentów Trójmiasta z lokalnymi firmami i uczelniami. Stop brain drain w OMGGS."
      },
      { property: "og:title", content: "Nabla – Drop Marketplace" },
      {
        property: "og:description",
        content: "Realne projekty dla studentów Politechniki Gdańskiej, UG i ASP."
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$3.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(Outlet, {}) })
  ] }) });
}
const $$splitComponentImporter$2 = () => import("./students-lND4idHm.js");
const Route$2 = createFileRoute("/students")({
  head: () => ({
    meta: [{
      title: "Drop Marketplace – Profile Studentów | Nabla"
    }, {
      name: "description",
      content: "Katalog studentów Trójmiasta zweryfikowanych przez uczelnie. Portfolio realnych projektów dla pomorskich firm."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./events-xsfAFQQe.js");
const Route$1 = createFileRoute("/events")({
  head: () => ({
    meta: [{
      title: "Wydarzenia & Networking – Nabla"
    }, {
      name: "description",
      content: "Speed-date'y, mini-targi i Demo Day łączące studentów Trójmiasta z lokalnym biznesem."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-ThpCYhVh.js");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Wyzwania Biznesowe – Nabla Drop Marketplace"
    }, {
      name: "description",
      content: "Realne wyzwania od firm z Trójmiasta dla studentów Politechniki Gdańskiej, UG i ASP."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const StudentsRoute = Route$2.update({
  id: "/students",
  path: "/students",
  getParentRoute: () => Route$3
});
const EventsRoute = Route$1.update({
  id: "/events",
  path: "/events",
  getParentRoute: () => Route$3
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$3
});
const rootRouteChildren = {
  IndexRoute,
  EventsRoute,
  StudentsRoute
};
const routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
