import { defineArrayMember, defineField, defineType } from 'sanity';
import { charCountInput } from '../components/CharCountInput';
import { imageWithAlt, seoFields, seoGroups } from './shared';

export const author = defineType({
  name: 'author',
  title: 'Autor',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre y apellido',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Puesto',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'company',
      title: 'Empresa',
      type: 'string',
      initialValue: 'Hiweb',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'linkedin',
      title: 'LinkedIn',
      type: 'url',
      validation: (rule) =>
        rule.required().uri({ scheme: ['http', 'https'] }),
    }),
    imageWithAlt({
      name: 'photo',
      title: 'Foto de perfil',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
    }),
  ],
  preview: {
    select: { title: 'name', role: 'role', company: 'company', media: 'photo' },
    prepare: ({ title, role, company }) => ({
      title,
      subtitle: [role, company].filter(Boolean).join(' · '),
    }),
  },
});

export const post = defineType({
  name: 'post',
  title: 'Artículo',
  type: 'document',
  groups: seoGroups,
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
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
      name: 'esSlug',
      title: 'Slug en español',
      type: 'string',
      group: 'content',
      description: 'Empareja este artículo con su versión en español.',
      hidden: ({ document }) => document?.locale !== 'en',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: {
        source: 'title',
        maxLength: 96,
        isUnique: async (slug, context) => {
          const { document, getClient } = context;
          if (!document || !slug) return true;
          const id = document._id.replace(/^drafts\./, '');
          const locale = document.locale ?? 'es';
          const client = getClient({ apiVersion: '2024-01-01' });
          const count = await client.fetch(
            `count(*[_type == "post" && slug.current == $slug && coalesce(locale, "es") == $locale && !(_id in [$id, $draftId])])`,
            { slug, locale, id, draftId: `drafts.${id}` },
          );
          return count === 0;
        },
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      group: 'content',
      components: { input: charCountInput(155, 160) },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'keyword',
      title: 'Keyword',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'author',
      title: 'Autor',
      type: 'reference',
      group: 'content',
      to: [{ type: 'author' }],
      description: 'Ficha con nombre, puesto, empresa y LinkedIn.',
    }),
    defineField({
      name: 'autor',
      title: 'Autor (texto)',
      type: 'string',
      group: 'content',
      description: 'Respaldo si el artículo no tiene ficha de autor.',
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha',
      type: 'date',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Destacado',
      type: 'boolean',
      group: 'content',
      initialValue: false,
    }),
    defineField({
      name: 'readingMinutes',
      title: 'Minutos de lectura',
      type: 'number',
      group: 'content',
      description: 'Si lo dejas vacío, se calcula del cuerpo a 200 palabras por minuto.',
      validation: (rule) => rule.min(1).max(180).integer(),
    }),
    defineField({
      name: 'categoriaServicio',
      title: 'Categoría servicio',
      type: 'reference',
      group: 'content',
      to: [{ type: 'service' }],
    }),
    defineField({
      name: 'categoriaIndustria',
      title: 'Categoría industria',
      type: 'reference',
      group: 'content',
      to: [{ type: 'industry' }],
    }),
    imageWithAlt({ name: 'cover', title: 'Portada', group: 'content' }),
    defineField({
      name: 'body',
      title: 'Cuerpo',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({ type: 'block' }),
        defineArrayMember({ type: 'table' }),
        defineArrayMember({ type: 'blogTable' }),
        defineArrayMember({ type: 'faqBlock' }),
        defineArrayMember({ type: 'googleAdsCostCalculator' }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          validation: (rule) =>
            rule
              .custom((value: { asset?: unknown; alt?: string } | undefined) =>
                value?.asset && !value.alt?.trim() ? 'Falta el texto alternativo de la imagen' : true,
              )
              .warning(),
          fields: [
            defineField({
              name: 'alt',
              title: 'Texto alternativo',
              type: 'string',
            }),
            defineField({
              name: 'caption',
              title: 'Pie de foto',
              type: 'string',
            }),
          ],
        }),
      ],
      components: {
        portableText: {
          plugins: (props) =>
            props.renderDefault({
              ...props,
              plugins: {
                ...props.plugins,
                table: { enabled: true },
              },
            }),
        },
      },
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({ type: 'faqItem' })],
    }),
    ...seoFields,
  ],
  orderings: [
    {
      title: 'Fecha',
      name: 'fechaDesc',
      by: [{ field: 'fecha', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', authorName: 'author.name', autor: 'autor', media: 'cover', locale: 'locale' },
    prepare: ({ title, authorName, autor, media, locale }) => ({
      title,
      subtitle: [locale === 'en' ? 'English' : 'Español', authorName || autor].filter(Boolean).join(' · '),
      media,
    }),
  },
});
