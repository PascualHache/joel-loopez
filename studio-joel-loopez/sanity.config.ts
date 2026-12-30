import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {esESLocale} from '@sanity/locale-es-es'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Web de Joel Loopez',
  projectId: 'cabiyw63',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title('Contenido')
          .items([
            orderableDocumentListDeskItem({type: 'work', title: 'Música hecha para ti', S, context}),
            orderableDocumentListDeskItem({type: 'library', title: 'Licencias', S, context}),
            orderableDocumentListDeskItem({type: 'musicPack', title: 'Music packs', S, context}),
            orderableDocumentListDeskItem({type: 'soundPack', title: 'Packs de sonidos', S, context}),
          ]),
    }),
    esESLocale(),
  ],
  schema: {types: schemaTypes},
})
