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
} as const;

export const cityLanding = defineType({
  name: 'cityLanding',
  title: 'Landing ciudad',
  type: 'document',
  icon: PinIcon,
  groups: seoGroups,
  fields: [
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
      description: 'La página queda en /estados/<slug>.',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) =>
        rule.required().custom((value) => {
          const current = value?.current;
          if (!current) return 'El slug es obligatorio';
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(current)) {
            return 'Solo minúsculas, números y guiones.';
          }
          return true;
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
    select: { title: 'title', city: 'city', slug: 'slug.current' },
    prepare: ({ title, city, slug }) => ({
      title: title || city || 'Landing ciudad',
      subtitle: slug ? `/estados/${slug}` : 'Sin slug',
    }),
  },
});
