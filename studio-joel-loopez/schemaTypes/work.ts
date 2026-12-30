import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {bilingualField} from './bilingual'

/** A video with Joel's score, shown in "Music made for you" on /music and, if featured, on the home. */
export const work = defineType({
  name: 'work',
  title: 'Trabajo a medida',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'title',
      title: 'Cliente o proyecto',
      type: 'string',
      description: 'Ej.: “Rip Curl”.',
      validation: (rule) => rule.required().max(40),
    }),
    bilingualField({
      name: 'meta',
      title: 'Subtítulo',
      description: 'Una línea bajo el título, opcional. Ej.: “Original soundtrack” / “Banda sonora original”.',
      max: 60,
    }),
    defineField({
      name: 'url',
      title: 'Enlace de Vimeo',
      type: 'url',
      description:
        'El que da el botón “Compartir” de Vimeo, entero. Ej.: https://vimeo.com/262947557/9c8ac14fb1',
      validation: (rule) =>
        rule
          .required()
          .uri({scheme: ['https']})
          .custom((url?: string) =>
            !url || /^https:\/\/(www\.)?vimeo\.com\/\d+(\/[0-9a-f]+)?\/?([?#].*)?$/.test(url)
              ? true
              : 'Tiene que ser un enlace a un vídeo de Vimeo, como https://vimeo.com/262947557',
          ),
    }),
    defineField({
      name: 'length',
      title: 'Duración',
      type: 'string',
      description: 'Minutos y segundos. Ej.: 3:13',
      validation: (rule) =>
        rule.required().regex(/^\d{1,2}:[0-5]\d$/, {name: 'minutos:segundos, como 3:13'}),
    }),
    defineField({
      name: 'poster',
      title: 'Portada',
      type: 'image',
      description: 'Un fotograma horizontal (16:9), de 1280 × 720 px o más.',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Mostrar en la portada de la web',
      type: 'boolean',
      description: 'La portada enseña 3: si marcas más, salen los 3 primeros de la lista.',
      initialValue: false,
    }),
    orderRankField({type: 'work', newItemPosition: 'before'}),
  ],
  preview: {
    select: {title: 'title', meta: 'meta.es', metaEn: 'meta.en', featured: 'featured', media: 'poster'},
    prepare: ({title, meta, metaEn, featured, media}) => ({
      title,
      subtitle: [featured && 'En portada', meta || metaEn].filter(Boolean).join(' · '),
      media,
    }),
  },
})
