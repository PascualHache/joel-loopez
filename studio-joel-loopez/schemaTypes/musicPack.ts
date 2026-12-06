import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

/** A music pack sold on itch.io, shown in the "Music packs" grid of /music. */
export const musicPack = defineType({
  name: 'musicPack',
  title: 'Music pack',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      description: 'Tal como aparece en la web, en inglés. Ej.: “Western Music Pack”.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'desc',
      title: 'Descripción corta',
      type: 'string',
      description: 'Una línea bajo el nombre. Ej.: “Wild west for your game”.',
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: 'cover',
      title: 'Portada',
      type: 'image',
      description: 'La misma portada de itch.io, 630 × 500 px.',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tracks',
      title: 'Número de pistas',
      type: 'number',
      validation: (rule) => rule.required().integer().positive(),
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
    orderRankField({type: 'musicPack', newItemPosition: 'before'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'desc', media: 'cover'},
  },
})
