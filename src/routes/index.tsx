import { createFileRoute } from "@tanstack/react-router";

import { Landing } from "@/components/landing/Landing";

const title = "Atlas Visual de Mapas Astrais | 120 Fichas de Astrologia";
const description =
  "Aprenda a organizar a interpretação de mapas natais com 120 fichas visuais, 10 módulos, Método de Leitura em 6 Passos e 5 bônus práticos.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});
