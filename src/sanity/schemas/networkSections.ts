import { BoltIcon } from '@sanity/icons/Bolt';
import { CheckmarkCircleIcon } from '@sanity/icons/CheckmarkCircle';
import { DocumentIcon } from '@sanity/icons/Document';
import { HelpCircleIcon } from '@sanity/icons/HelpCircle';
import { ImageIcon } from '@sanity/icons/Image';
import { RocketIcon } from '@sanity/icons/Rocket';
import { TransferIcon } from '@sanity/icons/Transfer';
import { UsersIcon } from '@sanity/icons/Users';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { getNetworkCopy, type NetworkLocale } from '../../data/network';
import { headingTitleField, imageWithAlt, withVisibility } from './shared';

const dialog = { options: { modal: { type: 'dialog' as const, width: 'medium' as const } } };

function preview(subtitle: string) {
  return {
    select: { title: 'title' },
    prepare: ({ title }: { title?: string }) => ({ title: title || subtitle, subtitle }),
  };
}

function textItem(name: string, title: string) {
  return defineArrayMember({
    type: 'object',
    name,
    fields: [
      defineField({ name: 'title', title: 'Título', type: 'string', validation: (rule) => rule.required() }),
      defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 3, validation: (rule) => rule.required() }),
    ],
    preview: { select: { title: 'title', subtitle: 'description' } },
  });
}

export const networkHero = defineType({
  name: 'networkHero',
  title: 'Hero',
  type: 'object',
  icon: ImageIcon,
  fields: [
    headingTitleField({ required: true }),
    defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 4 }),
    defineField({ name: 'ctaLabel', title: 'Botón principal', type: 'string' }),
    defineField({ name: 'ctaHref', title: 'URL principal', type: 'string', initialValue: '#unete' }),
    defineField({ name: 'secondaryLabel', title: 'Botón secundario', type: 'string' }),
    defineField({ name: 'secondaryHref', title: 'URL secundaria', type: 'string', initialValue: '#proceso' }),
  ],
  preview: preview('Sección Hero'),
});

export const networkStory = defineType({
  name: 'networkStory',
  title: 'Qué es',
  type: 'object',
  icon: TransferIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Badge', type: 'string' }),
    headingTitleField(),
    defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 4 }),
    defineField({
      name: 'beats',
      title: 'Pasos',
      type: 'array',
      description: 'Los tres textos debajo de la animación.',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'kicker', title: 'Etiqueta', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'title', title: 'Título', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'text', title: 'Texto', type: 'text', rows: 2, validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'title', subtitle: 'kicker' } },
        }),
      ],
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: 'creators',
      title: 'Creadores de la animación',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: 'brands',
      title: 'Marcas de la animación',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (rule) => rule.max(3),
    }),
    defineField({ name: 'brand', title: 'Etiqueta de marca', type: 'string' }),
    defineField({ name: 'offer', title: 'Etiqueta de la propuesta', type: 'string' }),
    defineField({ name: 'pay', title: 'Texto del pago', type: 'string' }),
    defineField({ name: 'accept', title: 'Botón antes de aceptar', type: 'string' }),
    defineField({ name: 'accepted', title: 'Botón aceptado', type: 'string' }),
  ],
  preview: preview('Sección Qué es'),
});

export const networkAudiences = defineType({
  name: 'networkAudiences',
  title: 'Para quién es',
  type: 'object',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Badge', type: 'string' }),
    headingTitleField(),
    defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 2 }),
    defineField({ name: 'projectsLabel', title: 'Etiqueta de proyectos', type: 'string' }),
    defineField({ name: 'photoPlaceholder', title: 'Texto sin foto', type: 'string' }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            imageWithAlt({ name: 'image', title: 'Foto' }),
            defineField({ name: 'title', title: 'Título', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 3, validation: (rule) => rule.required() }),
            defineField({ name: 'projects', title: 'Proyectos posibles', type: 'text', rows: 3 }),
          ],
          preview: { select: { title: 'title', media: 'image' } },
        }),
      ],
      validation: (rule) => rule.max(6),
    }),
  ],
  preview: preview('Sección Para quién es'),
});

export const networkRoster = defineType({
  name: 'networkRoster',
  title: 'Portafolio',
  type: 'object',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Badge', type: 'string' }),
    headingTitleField(),
    defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 3 }),
    defineField({ name: 'ctaLabel', title: 'Botón', type: 'string' }),
  ],
  preview: preview('Sección Portafolio'),
});

export const networkSteps = defineType({
  name: 'networkSteps',
  title: 'Cómo funciona',
  type: 'object',
  icon: BoltIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Badge', type: 'string' }),
    headingTitleField(),
    defineField({
      name: 'items',
      title: 'Pasos',
      type: 'array',
      of: [textItem('networkStep', 'Paso')],
    }),
  ],
  preview: preview('Sección Cómo funciona'),
});

export const networkBenefits = defineType({
  name: 'networkBenefits',
  title: 'Beneficios',
  type: 'object',
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Badge', type: 'string' }),
    headingTitleField(),
    defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 3 }),
    defineField({ name: 'cards', title: 'Cards', type: 'array', of: [textItem('networkBenefit', 'Beneficio')] }),
  ],
  preview: preview('Sección Beneficios'),
});

export const networkRequirements = defineType({
  name: 'networkRequirements',
  title: 'Requisitos',
  type: 'object',
  icon: DocumentIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Badge', type: 'string' }),
    headingTitleField(),
    defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 3 }),
    defineField({ name: 'cards', title: 'Cards', type: 'array', of: [textItem('networkRequirement', 'Requisito')] }),
  ],
  preview: preview('Sección Requisitos'),
});

export const networkApplySection = defineType({
  name: 'networkApply',
  title: 'Registro',
  type: 'object',
  icon: DocumentIcon,
  fields: [
    headingTitleField(),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      description: 'El formulario conserva sus preguntas. Aquí se editan el título y este párrafo.',
    }),
  ],
  preview: preview('Sección Registro'),
});

export const networkFaq = defineType({
  name: 'networkFaq',
  title: 'FAQ',
  type: 'object',
  icon: HelpCircleIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Badge', type: 'string' }),
    headingTitleField(),
    defineField({
      name: 'items',
      title: 'Preguntas',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'question', title: 'Pregunta', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'answer', title: 'Respuesta', type: 'text', rows: 3, validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'question' } },
        }),
      ],
    }),
  ],
  preview: preview('Sección FAQ'),
});

export const networkClose = defineType({
  name: 'networkClose',
  title: 'Cierre',
  type: 'object',
  icon: RocketIcon,
  fields: [
    defineField({ name: 'badge', title: 'Badge', type: 'string' }),
    headingTitleField(),
    defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 3 }),
    defineField({ name: 'ctaLabel', title: 'Botón', type: 'string' }),
    defineField({ name: 'ctaHref', title: 'URL del botón', type: 'string', initialValue: '#unete' }),
  ],
  preview: preview('Sección Cierre'),
});

export const networkSectionMembers = [
  defineArrayMember({ type: 'networkHero', ...dialog }),
  defineArrayMember({ type: 'networkStory', ...dialog }),
  defineArrayMember({ type: 'networkAudiences', ...dialog }),
  defineArrayMember({ type: 'networkRoster', ...dialog }),
  defineArrayMember({ type: 'networkSteps', ...dialog }),
  defineArrayMember({ type: 'networkBenefits', ...dialog }),
  defineArrayMember({ type: 'networkRequirements', ...dialog }),
  defineArrayMember({ type: 'networkApply', ...dialog }),
  defineArrayMember({ type: 'networkFaq', ...dialog }),
  defineArrayMember({ type: 'networkClose', ...dialog }),
];

export const networkSectionTypes = [
  networkHero,
  networkStory,
  networkAudiences,
  networkRoster,
  networkSteps,
  networkBenefits,
  networkRequirements,
  networkApplySection,
  networkFaq,
  networkClose,
].map(withVisibility);

function keyed<T extends Record<string, unknown>>(type: string, value: T) {
  return { _type: type, _key: `${type}-${Math.random().toString(36).slice(2, 8)}`, ...value };
}

/** The page as it ships, so a new Studio document opens with every section ready to edit. */
export function networkPageValue(locale: NetworkLocale) {
  const copy = getNetworkCopy(locale);
  return {
    locale,
    metaTitle: copy.metaTitle,
    metaDescription: copy.metaDescription,
    sections: [
      keyed('networkHero', {
        title: copy.hero.title,
        description: copy.hero.description,
        ctaLabel: copy.hero.cta,
        ctaHref: '#unete',
        secondaryLabel: copy.hero.cta2,
        secondaryHref: '#proceso',
      }),
      keyed('networkStory', {
        eyebrow: copy.story.eyebrow,
        title: copy.story.title,
        description: copy.story.description,
        beats: copy.story.beats,
        creators: copy.story.stage.creators,
        brands: copy.story.stage.brands,
        brand: copy.story.stage.brand,
        offer: copy.story.stage.offer,
        pay: copy.story.stage.pay,
        accept: copy.story.stage.accept,
        accepted: copy.story.stage.accepted,
      }),
      keyed('networkAudiences', {
        eyebrow: copy.audiences.eyebrow,
        title: copy.audiences.title,
        description: copy.audiences.description,
        projectsLabel: copy.audiences.projectsLabel,
        photoPlaceholder: copy.audiences.photoPlaceholder,
        cards: copy.audiences.cards,
      }),
      keyed('networkRoster', {
        eyebrow: copy.portfolio.eyebrow,
        title: copy.portfolio.title,
        description: copy.portfolio.description,
        ctaLabel: copy.portfolio.cta,
      }),
      keyed('networkSteps', {
        eyebrow: copy.steps.eyebrow,
        title: copy.steps.title,
        items: copy.steps.items,
      }),
      keyed('networkBenefits', {
        eyebrow: copy.benefits.eyebrow,
        title: copy.benefits.title,
        description: copy.benefits.description,
        cards: copy.benefits.cards,
      }),
      keyed('networkRequirements', {
        eyebrow: copy.requirements.eyebrow,
        title: copy.requirements.title,
        description: copy.requirements.description,
        cards: copy.requirements.cards,
      }),
      keyed('networkApply', {
        title: copy.form.title,
        description: copy.form.description,
      }),
      keyed('networkFaq', {
        eyebrow: copy.faq.eyebrow,
        title: copy.faq.title,
        items: copy.faq.items,
      }),
      keyed('networkClose', {
        badge: copy.close.badge,
        title: copy.close.title,
        description: copy.close.description,
        ctaLabel: copy.close.cta,
        ctaHref: '#unete',
      }),
    ],
  };
}
