import { PinIcon } from '@sanity/icons/Pin';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { cityLandingTemplateSections } from '../cityLandingTemplate';
import { sectionInsertMenu } from '../sectionInsertMenu';
import { seoFields, seoGroups } from './shared';

export const CITY_LANDING_SECTION_MEMBERS = [
  defineArrayMember({ type: 'homeHero' }),
  defineArrayMember({ type: 'pillarGrid' }),
  defineArrayMember({ type: 'serviceGrid' }),
  defineArrayMember({ type: 'industryTabs' }),
  defineArrayMember({ type: 'processPhases' }),
  defineArrayMember({ type: 'caseStories' }),
  defineArrayMember({ type: 'casePreview' }),
  defineArrayMember({ type: 'faqSection' }),
  defineArrayMember({ type: 'finalCta' }),
  defineArrayMember({ type: 'teamGrid' }),
  defineArrayMember({ type: 'metricsBand' }),
  defineArrayMember({ type: 'beforeAfter' }),
];

export const CITY_LANDING_IDS = {
  merida: 'cityLanding-merida',
  monterrey: 'cityLanding-monterrey',
  cancun: 'cityLanding-cancun',
  meridaEn: 'cityLanding-merida-en',
  monterreyEn: 'cityLanding-monterrey-en',
  cancunEn: 'cityLanding-cancun-en',
} as const;

export const cityLanding = defineType({
  name: 'cityLanding',
  title: 'Landing ciudad',
  type: 'document',
  icon: PinIcon,
  groups: seoGroups,
  fields: [
    defineField({
      name: 'locale',
      title: 'Idioma',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Español', value: 'es' },
          { title: 'English', value: 'en' },
        ],
        layout: 'radio',
      },
      initialValue: 'es',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Nombre interno',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'city',
      title: 'Ciudad',
      type: 'string',
      group: 'content',
      description: 'Etiqueta corta para textos de plantilla (Mérida, Monterrey, Cancún).',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      description: 'Español: /estados/<slug>. English: /en/states/<slug>.',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) =>
        rule.required().custom(async (value, context) => {
          const current = value?.current;
          if (!current) return 'El slug es obligatorio';
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(current)) {
            return 'Solo minúsculas, números y guiones.';
          }
          const document = context.document;
          if (!document) return true;
          const id = String(document._id ?? '').replace(/^drafts\./, '');
          const locale = (document as { locale?: string }).locale ?? 'es';
          const client = context.getClient({ apiVersion: '2024-01-01' });
          const count = await client.fetch(
            `count(*[_type == "cityLanding" && slug.current == $slug && coalesce(locale, "es") == $locale && !(_id in [$id, $draftId])])`,
            { slug: current, locale, id, draftId: `drafts.${id}` },
          );
          return count === 0 || 'Ya hay una landing con este slug en este idioma';
        }),
    }),
    defineField({
      name: 'sections',
      title: 'Secciones',
      type: 'array',
      group: 'content',
      description: 'Mini page builder: añade, reordena o quita bloques.',
      of: CITY_LANDING_SECTION_MEMBERS,
      options: { insertMenu: sectionInsertMenu },
      initialValue: () => cityLandingTemplateSections('Ciudad'),
    }),
    ...seoFields,
  ],
  preview: {
    select: { title: 'title', city: 'city', slug: 'slug.current', locale: 'locale' },
    prepare: ({ title, city, slug, locale }) => {
      const english = locale === 'en';
      return {
        title: title || city || 'Landing ciudad',
        subtitle: slug
          ? `${english ? 'English' : 'Español'} · ${english ? `/en/states/${slug}` : `/estados/${slug}`}`
          : english
            ? 'English'
            : 'Español',
      };
    },
  },
});
