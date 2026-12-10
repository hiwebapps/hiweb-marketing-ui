import { CITY_HERO_CASES } from '../../data/city-landings/hero-cases';
import type {
  CaseRecord,
  CityLandingPage,
  CityLandingSection,
  IndustryRecord,
  LandingPage,
  LandingSection,
  PersonRecord,
  ServiceRecord,
} from './types';

type LandingCatalogs = {
  services: ServiceRecord[];
  industries: IndustryRecord[];
  cases: CaseRecord[];
  people: PersonRecord[];
};

function caseImage(item: CaseRecord) {
  return (item.data.imagen ?? item.data.seo?.ogImage) as string | undefined;
}

function hydrateCityHeroCases(catalogs: LandingCatalogs) {
  const byId = new Map(catalogs.cases.map((item) => [item.id, item]));
  return CITY_HERO_CASES.map((fallback) => {
    const match = byId.get(fallback.id);
    const image = match ? caseImage(match) : undefined;
    return {
      id: fallback.id,
      cliente: match?.data.cliente ?? fallback.cliente,
      image: image ?? fallback.image,
    };
  });
}

function hydrateSection<T extends LandingSection | CityLandingSection>(
  section: T,
  catalogs: LandingCatalogs,
  opts?: { cityHero?: boolean },
): T {
  if (section._type === 'serviceGrid' && section.source !== 'refs') {
    return {
      ...section,
      services: catalogs.services.map((item) => ({
        id: item.id,
        nombre: item.data.nombre,
        tagline: item.data.tagline,
      })),
    };
  }
  if (section._type === 'industryGrid' && section.industries.length === 0 && section.source !== 'refs') {
    return {
      ...section,
      industries: catalogs.industries.map((item) => ({
        id: item.id,
        nombre: item.data.nombre,
        tagline: item.data.tagline,
        puntos: item.data.porQue.map((punto) => punto.title),
      })),
    };
  }
  if (section._type === 'caseStories' && section.source !== 'refs') {
    return { ...section, cases: catalogs.cases };
  }
  if (section._type === 'casePreview' && section.source !== 'refs') {
    return { ...section, cases: catalogs.cases };
  }
  if (section._type === 'teamGrid' && section.source !== 'refs') {
    return { ...section, people: catalogs.people };
  }
  if (section._type === 'homeHero' && section.cases.length === 0) {
    if (opts?.cityHero) {
      return { ...section, cases: hydrateCityHeroCases(catalogs) };
    }
    if (catalogs.cases.length) {
      return {
        ...section,
        cases: catalogs.cases
          .filter((item) => caseImage(item))
          .map((item) => ({
            id: item.id,
            cliente: item.data.cliente,
            image: caseImage(item),
          })),
      };
    }
  }
  return section;
}

export function hydrateLanding(page: LandingPage, catalogs: LandingCatalogs): LandingPage {
  return {
    ...page,
    sections: page.sections.map((section) => hydrateSection(section, catalogs)),
  };
}

export function hydrateCityLanding(page: CityLandingPage, catalogs: LandingCatalogs): CityLandingPage {
  return {
    ...page,
    sections: page.sections.map((section) => hydrateSection(section, catalogs, { cityHero: true })),
  };
}

export function landingNeedsCatalogs(page: LandingPage | CityLandingPage) {
  return {
    services: page.sections.some((section) => section._type === 'serviceGrid' && 'source' in section && section.source !== 'refs'),
    industries: page.sections.some((section) => section._type === 'industryGrid' && 'source' in section && section.source !== 'refs'),
    cases:
      page.sections.some(
        (section) =>
          (section._type === 'caseStories' || section._type === 'casePreview') &&
          'source' in section &&
          section.source !== 'refs',
      ) || page.sections.some((section) => section._type === 'homeHero' && section.cases.length === 0),
    people: page.sections.some((section) => section._type === 'teamGrid' && 'source' in section && section.source !== 'refs'),
  };
}