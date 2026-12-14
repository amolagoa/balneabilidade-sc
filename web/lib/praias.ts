export interface PraiaConfig {
  slug: string;
  nome: string;
  ids: string[];
  center: [number, number];
  zoom: number;
}

export const PRAIAS: PraiaConfig[] = [
  {
    slug: "lagoa",
    nome: "Lagoa da Conceição",
    ids: [
      "ima_a272b677-da5c-4ec0-85a1-1073e9ab9657",
      "ima_baa82159-ca26-491c-ad67-eab62fe743be",
      "ima_8aae1185-2b79-4105-aa77-fef316f5d153",
      "ima_1494ae2d-8307-40d2-901c-fbbeb7770ffc",
      "ima_b5496e45-13cd-4b84-b63f-d0ee27fb2b96",
      "ima_a86dd6f0-ac3a-44ae-805e-fcfee962e8f1",
      "ima_5fb54e16-6684-4431-a390-b09d57e6f69c",
      "ima_08bebfde-9d33-4a9f-87d3-4e4f0b983662",
      "ima_b9419cd1-fb31-4a89-972b-63d60ed26aaf",
    ],
    center: [-27.612, -48.462],
    zoom: 13,
  },
  {
    slug: "joaquina",
    nome: "Praia da Joaquina",
    ids: ["ima_b92ecc90-45d3-4988-9076-d253c2406ffa"],
    center: [-27.629, -48.448],
    zoom: 16,
  },
  {
    slug: "barra-da-lagoa",
    nome: "Barra da Lagoa",
    ids: ["ima_e3c7e06b-28e5-4128-9446-2607f88b0c2a", "ima_ea06f5a6-6586-4f00-9f28-37d30404372f"],
    center: [-27.572, -48.425],
    zoom: 15,
  },
];

export function getPraiaBySlug(slug: string): PraiaConfig | undefined {
  return PRAIAS.find((p) => p.slug === slug);
}

export function praiaSlugFromPathname(pathname: string): string {
  return pathname.split("/").filter(Boolean)[0] ?? "lagoa";
}
