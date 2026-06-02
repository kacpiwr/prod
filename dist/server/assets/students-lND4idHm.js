import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Sparkles, GraduationCap, BadgeCheck } from "lucide-react";
import { s as students, T as Tag, M as Modal } from "./ui-kit-BhPojstO.js";
function StudentsPage() {
  const [selected, setSelected] = useState(null);
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("section", { className: "mb-10 flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxs("span", { className: "inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground", children: [
        /* @__PURE__ */ jsx(Sparkles, { className: "h-3.5 w-3.5" }),
        " Drop Marketplace"
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "text-4xl font-bold tracking-tight md:text-5xl", children: "Talent z Trójmiasta. Zweryfikowany przez uczelnie." }),
      /* @__PURE__ */ jsx("p", { className: "max-w-2xl text-muted-foreground", children: "Każdy profil to student potwierdzony przez Politechnikę Gdańską, Uniwersytet Gdański lub ASP — z realnym portfolio dla lokalnych firm." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: students.map((s) => /* @__PURE__ */ jsxs("article", { className: "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)]", children: [
      /* @__PURE__ */ jsx("div", { className: "h-20", style: {
        background: "var(--gradient-primary)"
      } }),
      /* @__PURE__ */ jsxs("div", { className: "-mt-10 flex flex-col items-center px-5 pb-5", children: [
        /* @__PURE__ */ jsx("img", { src: s.avatar, alt: `${s.firstName} ${s.lastName}`, className: "h-20 w-20 rounded-full border-4 border-card object-cover shadow-md" }),
        /* @__PURE__ */ jsxs("h3", { className: "mt-3 text-base font-semibold", children: [
          s.firstName,
          " ",
          s.lastName
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "mt-0.5 flex items-center gap-1 text-center text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsx(GraduationCap, { className: "h-3.5 w-3.5" }),
          s.university
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-center text-xs text-muted-foreground", children: s.major }),
        /* @__PURE__ */ jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxs(Tag, { variant: "success", children: [
          /* @__PURE__ */ jsx(BadgeCheck, { className: "h-3 w-3" }),
          " Weryfikacja Akademicka"
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "mt-4 flex flex-wrap justify-center gap-1.5", children: s.skills.slice(0, 3).map((sk) => /* @__PURE__ */ jsx(Tag, { children: sk }, sk)) }),
        /* @__PURE__ */ jsx("button", { onClick: () => setSelected(s), className: "mt-5 w-full rounded-lg border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary transition group-hover:bg-primary group-hover:text-primary-foreground", children: "View Full CV / Profile" })
      ] })
    ] }, s.id)) }),
    /* @__PURE__ */ jsx(Modal, { open: !!selected, onClose: () => setSelected(null), title: selected ? `${selected.firstName} ${selected.lastName}` : "", children: selected && /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ jsx("img", { src: selected.avatar, alt: "", className: "h-20 w-20 rounded-full object-cover ring-4 ring-accent" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-1.5 text-sm font-medium", children: [
            /* @__PURE__ */ jsx(GraduationCap, { className: "h-4 w-4 text-primary" }),
            selected.university
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: selected.major }),
          /* @__PURE__ */ jsx("div", { className: "mt-2", children: /* @__PURE__ */ jsxs(Tag, { variant: "success", children: [
            /* @__PURE__ */ jsx(BadgeCheck, { className: "h-3 w-3" }),
            " Weryfikacja Akademicka"
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground", children: "O studentce/studencie" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm leading-relaxed", children: selected.summary })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground", children: "Umiejętności" }),
        /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1.5", children: selected.skills.map((s) => /* @__PURE__ */ jsx(Tag, { variant: "primary", children: s }, s)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground", children: "Portfolio – realne projekty dla firm" }),
        /* @__PURE__ */ jsx("div", { className: "space-y-3", children: selected.portfolio.map((p, i) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-border bg-secondary/40 p-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
            /* @__PURE__ */ jsx("h5", { className: "font-medium", children: p.title }),
            /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: p.company })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: p.description })
        ] }, i)) })
      ] })
    ] }) })
  ] });
}
export {
  StudentsPage as component
};
