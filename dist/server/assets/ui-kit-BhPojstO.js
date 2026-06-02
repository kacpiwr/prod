import { jsx, jsxs } from "react/jsx-runtime";
import { X } from "lucide-react";
const projects = [
  {
    id: "p1",
    company: "LPP S.A.",
    title: "ESG Strategy Analysis for Fashion Supply Chain",
    tags: ["ESG", "Strategy", "Sustainability"],
    description: "Pomóż nam zmapować emisję CO₂ w łańcuchu dostaw i zaproponuj realne usprawnienia dla marek Reserved i Sinsay.",
    location: "Gdańsk"
  },
  {
    id: "p2",
    company: "Energa Operator",
    title: "Smart City Waste Management",
    tags: ["IT", "Energetics", "IoT"],
    description: "Zaprojektuj system predykcji zapełnienia kontenerów w Trójmieście z wykorzystaniem czujników LoRaWAN.",
    location: "Gdynia"
  },
  {
    id: "p3",
    company: "Bolt Food Trójmiasto",
    title: "Optymalizacja tras kurierów w sezonie letnim",
    tags: ["Data Science", "Logistics", "Python"],
    description: "Sopot w lipcu = chaos. Stwórz model ML, który przewidzi szczyty zamówień w pasie nadmorskim.",
    location: "Sopot"
  },
  {
    id: "p4",
    company: "Stocznia Cesarska",
    title: "Rewitalizacja postoczniowej przestrzeni - kampania marketingowa",
    tags: ["Marketing", "Branding", "Social Media"],
    description: "Przygotuj strategię komunikacji dla nowej dzielnicy mixed-use na terenach dawnej Stoczni Gdańskiej.",
    location: "Gdańsk"
  },
  {
    id: "p5",
    company: "DCT Gdańsk",
    title: "Automatyzacja dokumentacji celnej",
    tags: ["IT", "Automation", "RPA"],
    description: "Największy terminal kontenerowy w Bałtyku szuka rozwiązań RPA do obsługi formularzy SAD.",
    location: "Gdańsk"
  },
  {
    id: "p6",
    company: "Sescom",
    title: "AI-asystent dla serwisantów technicznych",
    tags: ["AI", "LLM", "Mobile"],
    description: "Zbuduj prototyp asystenta opartego o LLM, który podpowiada serwisantowi rozwiązania w terenie.",
    location: "Gdańsk"
  }
];
const events = [
  {
    id: "e1",
    title: "Speed Networking @ Starter Gdańsk",
    date: "2026-06-12",
    location: "Inkubator Starter, Lęborska 3B, Gdańsk",
    type: "Networking",
    description: "20 firm, 80 studentów, 5 minut na rozmowę. Klasyczny format speed-date dla biznesu i talentów."
  },
  {
    id: "e2",
    title: "Campus Mini-Fair – Politechnika Gdańska",
    date: "2026-06-18",
    location: "Gmach Główny PG, Narutowicza 11/12",
    type: "Targi",
    description: "Mini-targi pracy i projektów na Wydziale ETI. Spotkaj LPP, Intel, Energę i lokalne startupy."
  },
  {
    id: "e3",
    title: "Drop Demo Day – pitchy studenckich rozwiązań",
    date: "2026-06-25",
    location: "Olivia Star, Olivia Business Centre, Gdańsk",
    type: "Demo Day",
    description: "Zespoły studenckie prezentują wyniki 8-tygodniowych projektów dla pomorskich SME."
  },
  {
    id: "e4",
    title: "Sopot Founders Brunch",
    date: "2026-07-03",
    location: "Hotel Sheraton, Sopot",
    type: "Networking",
    description: "Kameralne śniadanie z founderami trójmiejskich startupów. Limit: 40 osób."
  },
  {
    id: "e5",
    title: "Internship Kickoff – Lato 2026",
    date: "2026-07-10",
    location: "Uniwersytet Gdański, Wydział Zarządzania",
    type: "Staże",
    description: "Oficjalne otwarcie programu letnich staży Nabla. 120 miejsc w 35 firmach z OMGGS."
  }
];
const students = [
  {
    "id": "s9",
    "firstName": "Kacper",
    "lastName": "Cichy",
    "university": "Politechnika Gdańska",
    "major": "Analiza Danych & Chemia",
    "avatar": "https://media.licdn.com/dms/image/v2/D4D35AQEMJIWXqcZ-uA/profile-framedphoto-shrink_800_800/B4DZak1OONG4Ag-/0/1746522137805?e=1781024400&v=beta&t=AndFmnn3Ae5Vcep44q9-PJt2LsJi50lfqkOfPOXrmNQ",
    "skills": ["Python", "SQL", "R", "LaTeX", "Manual Testing", "JIRA", "JQL"],
    "summary": "Senior QA Tester / QA Analyst w QLOC, absolwent IB Diploma. Studiuje jednocześnie matematykę (analiza danych) oraz chemię na PG.",
    "portfolio": [
      {
        "title": "Senior Quality Assurance Tester",
        "company": "QLOC (Gdańsk)",
        "description": "Zarządzanie cyklem życia błędów w JIRA, testy manualne, regresyjne, smoke oraz eksploracyjne w zwinnym środowisku Agile. Tworzenie dashboardów JQL i optymalizacja procesów QA."
      }
    ]
  },
  {
    "id": "s10",
    "firstName": "Martyna",
    "lastName": "Uranowska",
    "university": "Uniwersytet Gdański",
    "major": "Modelowanie Matematyczne i Analiza Danych",
    "avatar": "https://media.licdn.com/dms/image/v2/D4E03AQF6JJ1QKGNIJA/profile-displayphoto-crop_800_800/B4EZ0CRMkfG4AI-/0/1773859557207?e=1781740800&v=beta&t=kkjxzDU8YuDZ5E1tC-Q2TF0TjCdnN1tWUoXO9Ij47lo",
    "skills": ["R Studio", "SQL", "Python", "Java", "Excel", "Machine Learning", "Econometrics"],
    "summary": "Studentka specjalizująca się w modelowaniu ekonometrycznym oraz Machine Learningu. Mentorka programowania i aktywna członkini Samorządu Studenckiego, poszukująca stażu. Profil powiązany z plikiem cv_mura.pdf.",
    "portfolio": [
      {
        "title": "Badania edukacyjne oparte na danych",
        "company": "Fundacja Infiro",
        "description": "Laureatka 4. miejsca w hackathonie Idea2Impact za koncepcję aplikacji do nauki matematyki. Projektowanie modeli analizujących wzorce uczenia się."
      },
      {
        "title": "Predykcja awarii ciężarówek Scania",
        "company": "DeepDive Academic Club",
        "description": "Opracowanie modelu klasyfikacyjnego w języku Python do przewidywania awarii układu pneumatycznego oraz optymalizacja kosztów detekcji."
      },
      {
        "title": "Analiza ekonometryczna: Ceny mieszkań w Polsce",
        "company": "Projekt Akademicki",
        "description": "Budowa modelu regresji wielorakiej w R w celu analizy wpływu czynników makroekonomicznych na ceny nieruchomości."
      }
    ]
  },
  {
    "id": "s11",
    "firstName": "Mateusz",
    "lastName": "Dadura",
    "university": "Politechnika Gdańska",
    "major": "Automatyka Cybernetyka i Robotyka",
    "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQE_tkmoOIQcqA/profile-displayphoto-crop_800_800/B4DZ3UyPClG8AI-/0/1777391435361?e=1781740800&v=beta&t=cBKAlCIaNwIqcXwBsXzCIc3DPWWpLSKzKLAmHXSeoic",
    "skills": ["Analytical Thinking", "Problem Solving", "Project Management", "Data Documentation"],
    "summary": "Student inżynierii na PG, posiadający doświadczenie w fundraisingu oraz obsłudze klienta. Działacz Polskiej Federacji Sportów Odważnikowych. Profil powiązany z plikiem CV-2.pdf.",
    "portfolio": [
      {
        "title": "Fundraiser",
        "company": "Unicef (Gdańsk)",
        "description": "Praca w charakterze fundraisingu na rzecz organizacji Unicef."
      },
      {
        "title": "Działacz / Sędzia krajowy",
        "company": "Polska Federacja Sportów Odważnikowych",
        "description": "Praca przy dokumentacji, tworzenie rankingów oraz aktywne sędziowanie na zawodach krajowych."
      }
    ]
  },
  {
    "id": "s12",
    "firstName": "Kacper",
    "lastName": "Wróbel",
    "university": "Politechnika Gdańska",
    "major": "Inżynieria Informatyczna",
    "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQEtQ9_Em9m0QQ/profile-displayphoto-crop_800_800/B4DZ45kblSIMAI-/0/1779082313584?e=1781740800&v=beta&t=2IklzusycfBUFjos_oJFMNXS_1OjUaTKPPfWwBOhHYA",
    "skills": ["Python", "Kotlin", "TypeScript", "SQL", "FastAPI", "SpringBoot", "React.js", "Cypress E2E", "CompTIA Security+"],
    "summary": "Inżynier oprogramowania i student informatyki specjalizujący się w backendzie Pythonowym, aplikacjach Computer Vision oraz automatyzacji testów QA. Profil powiązany z plikiem Kacper_Wrobel_CV-1.pdf.",
    "portfolio": [
      {
        "title": "Inżynier Oprogramowania (Kontrakt)",
        "company": "Lina Gdańsk",
        "description": "Rozwój systemu faktur finansowych zintegrowanego z KSeF dla Stacji Pilotów Morskich. Implementacja usługi synchronizacji w Kotlin/SpringBoot."
      },
      {
        "title": "Stażysta QA Automation Engineer",
        "company": "Erecept Sp. z o.o. Gdańsk",
        "description": "Opracowanie i utrzymywanie ponad 50 zautomatyzowanych testów E2E przy użyciu Cypress i TypeScript w przepływie pracy Agile/Scrum."
      },
      {
        "title": "Basketball AI Shooting Coach",
        "company": "Projekt Własny",
        "description": "Aplikacja CV w czasie rzeczywistym analizująca mechanikę rzutu w koszykówce przy użyciu Python, OpenCV, FastAPI i React."
      }
    ]
  }
];
function Modal({
  open,
  onClose,
  title,
  children
}) {
  if (!open) return null;
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm animate-in fade-in",
      onClick: onClose,
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          className: "relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-card shadow-2xl animate-in zoom-in-95",
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxs("div", { className: "sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 px-6 py-4 backdrop-blur", children: [
              /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: title }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: onClose,
                  className: "rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors",
                  "aria-label": "Zamknij",
                  children: /* @__PURE__ */ jsx(X, { className: "h-5 w-5" })
                }
              )
            ] }),
            /* @__PURE__ */ jsx("div", { className: "px-6 py-5", children })
          ]
        }
      )
    }
  );
}
function Tag({
  children,
  variant = "default"
}) {
  const styles = {
    default: "bg-secondary text-secondary-foreground",
    success: "bg-success/10 text-success ring-1 ring-success/20",
    primary: "bg-accent text-accent-foreground"
  };
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: `inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[variant]}`,
      children
    }
  );
}
export {
  Modal as M,
  Tag as T,
  events as e,
  projects as p,
  students as s
};
