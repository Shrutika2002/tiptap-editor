import StarterKit from '@tiptap/starter-kit'
import TextStyle from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'

import { Document } from './nodes/Document'
import { Page } from './nodes/Page'
import { PageBreak } from './nodes/PageBreak'
import { PaginationPlugin } from './plugins/pagination'

export const extensions = [
  // Disable default document
  StarterKit.configure({
    document: false,
  }),

  // Custom document structure
  Document,
  Page,
  PageBreak,

  // Text color (default black)
  TextStyle,
  Color.configure({
    types: ['textStyle'],
    defaultColor: '#000000',
  }),

  // Highlight
  Highlight.configure({
    multicolor: true,
  }),

  // ✅ AUTO PAGE BREAKING (PARAGRAPH-LEVEL)
  {
    addProseMirrorPlugins() {
      return [PaginationPlugin]
    },
  },
]
