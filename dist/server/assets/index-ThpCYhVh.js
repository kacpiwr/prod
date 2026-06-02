import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Sparkles, Plus, Building2, MapPin } from "lucide-react";
import { p as projects, T as Tag, M as Modal } from "./ui-kit-BhPojstO.js";
function ProjectsHub() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsx("section", { className: "mb-10 rounded-3xl px-8 py-12 shadow-[var(--shadow-card)]", style: {
      background: "var(--gradient-hero)"
    }, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-6 md:flex-row md:items-end md:justify-between", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
        /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-medium text-primary shadow-sm", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "h-3.5 w-3.5" }),
          " Pomorskie · Drop Marketplace"
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "mt-4 text-4xl font-bold tracking-tight md:text-5xl", children: "Wyzwania, które zatrzymają talent w Trójmieście." }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-muted-foreground md:text-lg", children: "Firmy z OMGGS zgłaszają realne problemy. Studenci PG, UG i ASP rozwiązują je w 8-tygodniowych sprintach." })
      ] }),
      /* @__PURE__ */ jsxs("button", { onClick: () => setOpen(true), className: "inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-card)] transition hover:scale-[1.02] hover:bg-primary-glow", children: [
        /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
        " Zgłoś Wyzwanie"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "mb-6 flex items-baseline justify-between", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-xl font-semibold", children: "Aktualne wyzwania" }),
      /* @__PURE__ */ jsxs("span", { className: "text-sm text-muted-foreground", children: [
        projects.length,
        " aktywnych projektów"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: projects.map((p) => /* @__PURE__ */ jsxs("article", { className: "group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground", children: [
        /* @__PURE__ */ jsx(Building2, { className: "h-3.5 w-3.5" }),
        p.company,
        /* @__PURE__ */ jsxs("span", { className: "ml-auto inline-flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(MapPin, { className: "h-3 w-3" }),
          p.location
        ] })
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold leading-tight group-hover:text-primary transition-colors", children: p.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground line-clamp-3", children: p.description }),
      /* @__PURE__ */ jsx("div", { className: "mt-4 flex flex-wrap gap-1.5", children: p.tags.map((t) => /* @__PURE__ */ jsx(Tag, { variant: "primary", children: t }, t)) }),
      /* @__PURE__ */ jsx("button", { className: "mt-5 self-start text-sm font-medium text-primary hover:underline", children: "Aplikuj jako zespół →" })
    ] }, p.id)) }),
    /* @__PURE__ */ jsx(Modal, { open, onClose: () => {
      setOpen(false);
      setSubmitted(false);
    }, title: "Zgłoś nowe wyzwanie", children: submitted ? /* @__PURE__ */ jsxs("div", { className: "py-6 text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success", children: "✓" }),
      /* @__PURE__ */ jsx("p", { className: "font-medium", children: "Dzięki! Zespół Nabla odezwie się w 24h." })
    ] }) : /* @__PURE__ */ jsxs("form", { className: "space-y-4", onSubmit: (e) => {
      e.preventDefault();
      setSubmitted(true);
    }, children: [
      [{
        l: "Nazwa firmy",
        p: "np. Stocznia Cesarska"
      }, {
        l: "Tytuł wyzwania",
        p: "np. Predykcja awarii dźwigów"
      }, {
        l: "Branża",
        p: "np. Energetyka, Logistyka, IT"
      }].map((f) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: f.l }),
        /* @__PURE__ */ jsx("input", { required: true, placeholder: f.p, className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none ring-ring/30 focus:ring-2" })
      ] }, f.l)),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: "Opis problemu" }),
        /* @__PURE__ */ jsx("textarea", { required: true, rows: 4, placeholder: "Opisz krótko realny problem, który chcesz rozwiązać ze studentami.", className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none ring-ring/30 focus:ring-2" })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", className: "w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-glow transition", children: "Wyślij zgłoszenie" })
    ] }) })
  ] });
}
export {
  ProjectsHub as component
};
