import { jsxs, jsx } from "react/jsx-runtime";
import { Calendar, MapPin, Users } from "lucide-react";
import { e as events, T as Tag } from "./ui-kit-BhPojstO.js";
function fmt(d) {
  return new Date(d).toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function EventsPage() {
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-10", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-4xl font-bold tracking-tight", children: "Ekspozycja i Inkubacja" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: "Wydarzenia łączące pomorskie SME ze studentami uczelni OMGGS." })
    ] }),
    /* @__PURE__ */ jsx("ol", { className: "relative space-y-6 border-l-2 border-border pl-6", children: events.map((e) => /* @__PURE__ */ jsxs("li", { className: "relative", children: [
      /* @__PURE__ */ jsx("span", { className: "absolute -left-[33px] flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-background", children: /* @__PURE__ */ jsx(Calendar, { className: "h-3 w-3" }) }),
      /* @__PURE__ */ jsxs("article", { className: "rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:shadow-[var(--shadow-card-hover)]", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(Tag, { children: e.type }),
            /* @__PURE__ */ jsx("h3", { className: "mt-2 text-lg font-semibold", children: e.title })
          ] }),
          /* @__PURE__ */ jsx("time", { className: "rounded-lg bg-accent px-3 py-1 text-sm font-medium text-accent-foreground", children: fmt(e.date) })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: e.description }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "h-3.5 w-3.5" }),
            e.location
          ] }),
          /* @__PURE__ */ jsxs("button", { className: "inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-glow transition", children: [
            /* @__PURE__ */ jsx(Users, { className: "h-4 w-4" }),
            " Weź udział"
          ] })
        ] })
      ] })
    ] }, e.id)) })
  ] });
}
export {
  EventsPage as component
};
