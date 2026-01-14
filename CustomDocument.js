import { Node } from '@tiptap/core';

const CustomDocument = Node.create({
  name: 'doc',
  topNode: true,
  content: 'page+',
});

export default CustomDocument;
