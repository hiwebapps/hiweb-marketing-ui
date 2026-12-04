import { UsersIcon } from '@sanity/icons/Users';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageWithAlt } from './shared';

const CATEGORIES = [
  { title: 'Influencer / Creador UGC', value: 'influencer' },
  { title: 'Blogger / Redactor', value: 'blogger' },
  { title: 'Modelo', value: 'modelo' },
];

export const creatorProfile = defineType({
  name: 'creatorProfile',
  title: 'Creador',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre artístico',
      type: 'string',
      description: 'El nombre público. No pongas el nombre legal.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Categorías',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { list: CATEGORIES },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'segments',
      title: 'Segmentos',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      description: 'Códigos del formulario: moda, belleza, viajes…',
    }),
    defineField({
      name: 'city',
      title: 'Ciudad',
      type: 'string',
    }),
    defineField({
      name: 'country',
      title: 'País',
      type: 'string',
    }),
    defineField({
      name: 'languages',
      title: 'Idiomas',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'bio',
      title: 'Sobre mí',
      type: 'text',
      rows: 5,
      description: 'Texto aprobado para el portafolio.',
    }),
    defineField({
      name: 'audience',
      title: 'Audiencia',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'site',
      title: 'Sitio web',
      type: 'url',
    }),
    defineField({
      name: 'socials',
      title: 'Redes',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'creatorSocial',
          fields: [
            defineField({
              name: 'network',
              title: 'Red',
              type: 'string',
              options: {
                list: [
                  { title: 'Instagram', value: 'instagram' },
                  { title: 'TikTok', value: 'tiktok' },
                  { title: 'YouTube', value: 'youtube' },
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'Web', value: 'web' },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: 'network', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({
      name: 'samples',
      title: 'Ejemplos de trabajo',
      type: 'array',
      description: 'Seleccionados por Hiweb.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'creatorSample',
          fields: [
            defineField({
              name: 'title',
              title: 'Título',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({ name: 'url', title: 'Link', type: 'url' }),
          ],
          preview: { select: { title: 'title', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({
      name: 'modelTypes',
      title: 'Tipo de trabajo (modelo)',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    imageWithAlt({
      name: 'photo',
      title: 'Foto',
      description: 'La foto del portafolio la elige Hiweb. Si está vacía, la ficha muestra el espacio de foto por confirmar.',
    }),
    defineField({
      name: 'featured',
      title: 'Destacado',
      type: 'boolean',
      description: 'Los destacados salen primero en /network y en el portafolio.',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'city', media: 'photo' },
  },
});
