// JSON-LD builders. Every value comes from src/data, so the structured data can
// never disagree with what the page shows. Fields that are still unknown
// (hours, map pin, email) are left out until they are filled in.

import { site } from '../data/site';
import { services } from '../data/services';
import type { Faq } from '../data/faq';

const abs = (base: URL | string, path: string) => new URL(path, base).href;

export const ids = {
  physician: (base: URL | string) => abs(base, '/#physician'),
  website: (base: URL | string) => abs(base, '/#website'),
};

export function physicianSchema(base: URL | string) {
  const schema: Record<string, unknown> = {
    '@type': 'Physician',
    '@id': ids.physician(base),
    name: site.nameAr,
    alternateName: [site.nameEn, site.shortNameEn, site.clinicAr, 'دكتورة صبرين بدر الديب'],
    description: `${site.nameAr}، ${site.titleAr} في ${site.areaAr}. ${site.taglineAr}.`,
    url: abs(base, '/'),
    image: abs(base, '/og-image.jpg'),
    logo: abs(base, '/android-chrome-512x512.png'),
    telephone: site.phone.intl,
    medicalSpecialty: ['https://schema.org/Gynecologic', 'https://schema.org/Obstetric'],
    availableLanguage: ['ar'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.streetAr,
      addressLocality: site.address.localityEn,
      addressRegion: site.address.regionEn,
      addressCountry: site.address.country,
    },
    areaServed: [
      { '@type': 'City', name: '15th of May City' },
      { '@type': 'City', name: 'Helwan' },
      { '@type': 'AdministrativeArea', name: 'Cairo' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.phone.intl,
      contactType: 'reservations',
      availableLanguage: ['ar'],
      areaServed: 'EG',
    },
    sameAs: [site.social.facebook, site.social.instagram],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'خدمات العيادة',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.nameAr,
          alternateName: s.nameEn,
          url: abs(base, `/services/${s.slug}/`),
        },
      })),
    },
  };

  if (site.email) schema.email = site.email;
  if (site.mapsUrl) schema.hasMap = site.mapsUrl;
  if (site.geo) {
    schema.geo = { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng };
  }
  if (site.hours.length) {
    schema.openingHoursSpecification = site.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    }));
  }
  return schema;
}

export function websiteSchema(base: URL | string) {
  return {
    '@type': 'WebSite',
    '@id': ids.website(base),
    url: abs(base, '/'),
    name: site.nameAr,
    alternateName: [site.nameEn, site.clinicAr],
    inLanguage: 'ar',
    publisher: { '@id': ids.physician(base) },
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(base: URL | string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(base, c.path),
    })),
  };
}

export function faqSchema(items: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: `${f.a} ${f.nudge}` },
    })),
  };
}

export function webPageSchema(
  base: URL | string,
  opts: { path: string; name: string; description: string; type?: string },
) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${abs(base, opts.path)}#webpage`,
    url: abs(base, opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: 'ar',
    isPartOf: { '@id': ids.website(base) },
    about: { '@id': ids.physician(base) },
  };
}

export function articleSchema(
  base: URL | string,
  opts: {
    path: string;
    title: string;
    description: string;
    section: string;
    published: Date;
    modified?: Date;
  },
) {
  const url = abs(base, opts.path);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: opts.title,
    description: opts.description,
    articleSection: opts.section,
    inLanguage: 'ar',
    image: abs(base, '/og-image.jpg'),
    datePublished: opts.published.toISOString(),
    dateModified: (opts.modified ?? opts.published).toISOString(),
    mainEntityOfPage: { '@type': 'MedicalWebPage', '@id': `${url}#webpage`, url },
    author: { '@id': ids.physician(base) },
    publisher: { '@id': ids.physician(base) },
    audience: { '@type': 'PeopleAudience', suggestedGender: 'female' },
  };
}

export function serviceSchema(
  base: URL | string,
  opts: { path: string; name: string; alternateName: string; description: string },
) {
  return {
    '@type': 'Service',
    '@id': `${abs(base, opts.path)}#service`,
    name: opts.name,
    alternateName: opts.alternateName,
    description: opts.description,
    url: abs(base, opts.path),
    serviceType: opts.alternateName,
    provider: { '@id': ids.physician(base) },
    areaServed: { '@type': 'City', name: '15th of May City' },
    availableChannel: {
      '@type': 'ServiceChannel',
      servicePhone: { '@type': 'ContactPoint', telephone: site.phone.intl },
    },
  };
}

export const graph = (...nodes: unknown[]) => ({
  '@context': 'https://schema.org',
  '@graph': nodes.filter(Boolean),
});
