import { Node, mergeAttributes } from '@tiptap/core'

export const Page = Node.create({
  name: 'page',
  group: 'block',
  content: 'block+',
  defining: true,

  addAttributes() {
    return {
      size: {
        default: 'a4',
        renderHTML: attrs => ({
          'data-size': attrs.size,
          class: `page page-${attrs.size}`,
        }),
      },
    }
  },

  parseHTML() {
    return [{ tag: 'section.page' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['section', mergeAttributes(HTMLAttributes), 0]
  },
})
