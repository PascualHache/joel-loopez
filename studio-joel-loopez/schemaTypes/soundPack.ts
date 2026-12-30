import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {bilingualField} from './bilingual'

/** A sound effects pack sold on itch.io, shown in "Sound packs" (18+) on /music. */
export const soundPack = defineType({
  name: 'soundPack',
  title: 'Pack de sonidos',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      description: 'Tal como aparece en itch.io, en inglés.',
      validation: (rule) => rule.required(),
    }),
    bilingualField({
      name: 'desc',
      title: 'Descripción corta',
      description: 'Una línea bajo el nombre. Ej.: “Voice sound effects” / “Efectos de voz”.',
      max: 60,
      required: true,
    }),
    defineField({
      name: 'price',
      title: 'Precio (€)',
      type: 'number',
      description: 'Sin el símbolo €. Usa punto para los decimales: 39.90',
      validation: (rule) => rule.required().positive().precision(2),
    }),
    defineField({
      name: 'href',
      title: 'Enlace en itch.io',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['https']}),
    }),
    orderRankField({type: 'soundPack', newItemPosition: 'before'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'desc.es'},
  },
})
