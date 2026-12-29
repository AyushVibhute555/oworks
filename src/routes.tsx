import type { RouteRecord } from "vite-react-ssg";
import { RootLayout } from "./App";
import { FILM_SLUGS, SERVICE_SLUGS, WORK_SLUGS } from "./seo/routes.mjs";

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import("./pages/Index")).default }),
      },
      {
        path: "about",
        lazy: async () => ({ Component: (await import("./pages/About")).default }),
      },
      {
        path: "services",
        lazy: async () => ({ Component: (await import("./pages/Services")).default }),
      },
      {
        path: "services/:slug",
        getStaticPaths: () => SERVICE_SLUGS.map((slug) => `services/${slug}`),
        lazy: async () => ({ Component: (await import("./pages/ServiceDetail")).default }),
      },
      {
        path: "work",
        lazy: async () => ({ Component: (await import("./pages/Work")).default }),
      },
      {
        path: "work/:slug",
        getStaticPaths: () => WORK_SLUGS.map((slug) => `work/${slug}`),
        lazy: async () => ({ Component: (await import("./pages/WorkDetail")).default }),
      },
      {
        path: "healthcare",
        lazy: async () => ({ Component: (await import("./pages/Partnerships")).default }),
      },
      {
        path: "partnerships",
        lazy: async () => ({ Component: (await import("./pages/Partnerships")).default }),
      },
      {
        path: "pricing",
        lazy: async () => ({ Component: (await import("./pages/Pricing")).default }),
      },
      {
        path: "films",
        lazy: async () => ({ Component: (await import("./pages/Films")).default }),
      },
      {
        path: "films/:slug",
        getStaticPaths: () => FILM_SLUGS.map((slug) => `films/${slug}`),
        lazy: async () => ({ Component: (await import("./pages/FilmDetail")).default }),
      },
      {
        path: "industries",
        lazy: async () => ({ Component: (await import("./pages/Industries")).default }),
      },
      {
        path: "insights",
        lazy: async () => ({ Component: (await import("./pages/Insights")).default }),
      },
      {
        path: "careers",
        lazy: async () => ({ Component: (await import("./pages/Careers")).default }),
      },
      {
        path: "privacy",
        lazy: async () => ({ Component: (await import("./pages/Privacy")).default }),
      },
      {
        path: "terms",
        lazy: async () => ({ Component: (await import("./pages/Terms")).default }),
      },
      {
        path: "contact",
        lazy: async () => ({ Component: (await import("./pages/Contact")).default }),
      },
      {
        path: "404",
        lazy: async () => ({ Component: (await import("./pages/NotFound")).default }),
      },
      {
        path: "*",
        lazy: async () => ({ Component: (await import("./pages/NotFound")).default }),
      },
    ],
  },
];
