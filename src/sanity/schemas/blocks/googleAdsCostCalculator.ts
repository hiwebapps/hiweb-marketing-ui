import { ChartUpwardIcon } from '@sanity/icons/ChartUpward';
import { defineField, defineType } from 'sanity';

export const googleAdsCostCalculator = defineType({
  name: 'googleAdsCostCalculator',
  title: 'Calculadora de costo Google Ads',
  type: 'object',
  icon: ChartUpwardIcon,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow (opcional)',
      type: 'string',
      initialValue: 'Calculadora de costo · 1 minuto',
    }),
    defineField({
      name: 'hint',
      title: 'Texto introductorio (opcional)',
      type: 'text',
      rows: 2,
      initialValue:
        'Escribe tu presupuesto, tu costo por clic y el porcentaje de clics que deja un contacto. Los resultados se actualizan al instante.',
    }),
  ],
  preview: {
    select: { eyebrow: 'eyebrow' },
    prepare({ eyebrow }) {
      return {
        title: eyebrow || 'Calculadora de costo Google Ads',
        subtitle: 'Bloque interactivo en el cuerpo del artículo',
        media: ChartUpwardIcon,
      };
    },
  },
});
