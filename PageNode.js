import { Node, mergeAttributes } from '@tiptap/core';

const PageNode = Node.create({
  name: 'page',
  group: 'block',
  content: 'block+',
  isolating: true,
  defining: true,

  parseHTML() {
    return [{ tag: 'div.page' }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes(HTMLAttributes, { class: 'page' }),
      0,
    ];
  },
});

export default PageNode;
