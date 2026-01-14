import { Extension } from '@tiptap/core';

const PageBreak = Extension.create({
  name: 'pageBreak',

  addCommands() {
    return {
      insertPageBreak:
        () =>
        ({ editor, tr, state }) => {
          const { selection } = state;
          const { $from } = selection;

          // Find the parent page node
          let pageDepth = null;
          for (let d = $from.depth; d > 0; d--) {
            if ($from.node(d).type.name === 'page') {
              pageDepth = d;
              break;
            }
          }

          if (pageDepth === null) {
            return false;
          }

          const pagePos = $from.after(pageDepth);

          // Create a new empty page (with header & footer if schema has them)
          const pageType = state.schema.nodes.page;
          const headerType = state.schema.nodes.pageHeader;
          const footerType = state.schema.nodes.pageFooter;
          const paragraphType = state.schema.nodes.paragraph;

          const newPage = pageType.create(
            { size: 'a4' },
            [
              headerType?.create({}, paragraphType.create()) ||
                paragraphType.create(),
              paragraphType.create(),
              footerType?.create({}, paragraphType.create()) ||
                paragraphType.create(),
            ].filter(Boolean)
          );

          tr.insert(pagePos, newPage);

          editor.view.dispatch(tr);

          // Move cursor into the new page
          editor.commands.focus(pagePos + 2);

          return true;
        },
    };
  },

  addKeyboardShortcuts() {
    return {
      'Mod-Enter': () => this.editor.commands.insertPageBreak(),
    };
  },
});

export default PageBreak;
