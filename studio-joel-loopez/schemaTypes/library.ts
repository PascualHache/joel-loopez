import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

/** A music library that licenses Joel's tracks, linked from "Licensing" on /music. */
export const library = defineType({
  name: 'library',
  title: 'Librería de música',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      description: 'La plataforma. Ej.: “AudioJungle”.',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: 'href',
      title: 'Enlace a tu perfil',
      type: 'url',
      description: 'La página de la plataforma con tus temas.',
      validation: (rule) => rule.required().uri({scheme: ['https']}),
    }),
    orderRankField({type: 'library', newItemPosition: 'after'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'href'},
  },
})
