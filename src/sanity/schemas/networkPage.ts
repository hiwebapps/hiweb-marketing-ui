import { UsersIcon } from '@sanity/icons/Users';
import { defineField, defineType } from 'sanity';
import { networkSectionMembers } from './networkSections';
import { seoFields } from './shared';

export const networkPage = defineType({
  name: 'networkPage',
  title: 'Hiweb Network',
  type: 'document',
  icon: UsersIcon,
  groups: [
    { name: 'datos', title: 'Datos', default: true },
    { name: 'content', title: 'Secciones' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'locale',
      title: 'Idioma',
      type: 'string',
      group: 'datos',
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
      name: 'sections',
      title: 'Secciones',
      type: 'array',
      group: 'content',
      description:
        'Mini page builder: añade, reordena o quita componentes de la página. Ocultar sección la deja aquí y la quita del sitio. Si la lista está vacía, el sitio usa la página actual.',
      of: networkSectionMembers,
      options: { insertMenu: { filter: true, views: [{ name: 'list' }] } },
      validation: (rule) =>
        rule.custom((sections: { _type?: string }[] | undefined) => {
          const types = (sections ?? []).map((section) => section._type);
          const duplicate = types.find((type, index) => types.indexOf(type) !== index);
          return duplicate ? 'Cada sección solo puede aparecer una vez.' : true;
        }),
    }),
    ...seoFields,
  ],
  preview: {
    select: { locale: 'locale' },
    prepare({ locale }) {
      return {
        title: 'Hiweb Network',
        subtitle: locale === 'en' ? 'English · /en/network' : 'Español · /network',
      };
    },
  },
});
