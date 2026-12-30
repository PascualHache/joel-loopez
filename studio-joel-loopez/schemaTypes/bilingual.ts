import {defineField} from 'sanity'

/** A one-line text in the site's two languages. Spanish is optional: the site falls back to English. */
export const bilingualField = ({
  name,
  title,
  description,
  max,
  required = false,
}: {
  name: string
  title: string
  description: string
  max: number
  required?: boolean
}) =>
  defineField({
    name,
    title,
    description,
    type: 'object',
    options: {columns: 2},
    fields: [
      defineField({
        name: 'en',
        title: 'Inglés',
        type: 'string',
        validation: (rule) => (required ? rule.required().max(max) : rule.max(max)),
      }),
      defineField({
        name: 'es',
        title: 'Español',
        type: 'string',
        description: 'Si lo dejas vacío, se usa el inglés.',
        validation: (rule) => rule.max(max),
      }),
    ],
    validation: (rule) =>
      rule.custom((value?: {en?: string; es?: string}) =>
        value?.es && !value.en ? 'Falta el texto en inglés.' : required && !value ? 'Obligatorio.' : true,
      ),
  })
