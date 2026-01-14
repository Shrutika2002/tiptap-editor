import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Node, Extension, mergeAttributes } from '@tiptap/core';
import './App.css';

/* ================================
   CUSTOM DOCUMENT
================================ */
const CustomDocument = Node.create({
  name: 'doc',
  topNode: true,
  content: 'page+',
});

/* ================================
   PAGE HEADER
================================ */
const PageHeader = Node.create({
  name: 'pageHeader',
  group: 'block',
  content: 'block+',
  defining: true,

  parseHTML() {
    return [{ tag: 'div.page-header' }];
  },

  renderHTML() {
    return ['div', { class: 'page-header' }, 0];
  },
});

/* ================================
   PAGE FOOTER
================================ */
const PageFooter = Node.create({
  name: 'pageFooter',
  group: 'block',
  content: 'block+',
  defining: true,

  parseHTML() {
    return [{ tag: 'div.page-footer' }];
  },

  renderHTML() {
    return ['div', { class: 'page-footer' }, 0];
  },
});

/* ================================
   PAGE NODE (A4 / LETTER)
================================ */
const PageNode = Node.create({
  name: 'page',
  group: 'block',
  isolating: true,
  defining: true,

  content: 'pageHeader block+ pageFooter',

  addAttributes() {
    return {
      size: {
        default: 'a4',
        parseHTML: element => element.getAttribute('data-size'),
        renderHTML: attributes => ({
          'data-size': attributes.size,
        }),
      },
    };
  },

  parseHTML() {
    return [{ tag: 'div.page' }];
  },

  renderHTML({ HTMLAttributes, node }) {
    const size = node?.attrs?.size || HTMLAttributes['data-size'] || 'a4';
    return [
      'div',
      mergeAttributes(HTMLAttributes, {
        'data-size': size,
        class: `page page-${size}`,
      }),
      0,
    ];
  },
});

/* ================================
   MANUAL PAGE BREAK (Ctrl + Enter)
================================ */
const PageBreak = Extension.create({
  name: 'pageBreak',

  addCommands() {
    return {
      insertPageBreak:
        () =>
        ({ editor }) => {
          return editor
            .chain()
            .focus()
            .insertContent(`
              <div class="page" data-size="a4">
                <div class="page-header"><p>Header</p></div>
                <p></p>
                <div class="page-footer"><p>Footer</p></div>
              </div>
            `)
            .run();
        },
    };
  },

  addKeyboardShortcuts() {
    return {
      'Mod-Enter': () => this.editor.commands.insertPageBreak(),
    };
  },
});

/* ================================
   APP
================================ */
export default function App() {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ document: false }),
      CustomDocument,
      PageNode,
      PageHeader,
      PageFooter,
      PageBreak,
    ],
    content: `
      <div class="page" data-size="a4">
        <div class="page-header">
          <p>Header</p>
        </div>

        <p>Start typing here...</p>

        <div class="page-footer">
          <p>Footer</p>
        </div>
      </div>
    `,
  });

  if (!editor) return null;

  return (
    <div className="app-root">
      <div className="toolbar">
        <button onClick={() => editor.chain().focus().toggleBold().run()}>
          Bold
        </button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()}>
          Italic
        </button>
        <button onClick={() => editor.chain().focus().toggleBulletList().run()}>
          Bullet
        </button>
        <button onClick={() => editor.chain().focus().toggleOrderedList().run()}>
          Numbered
        </button>

        <button onClick={() => editor.commands.insertPageBreak()}>
          Page Break (Ctrl + Enter)
        </button>

        <select
          onChange={(e) =>
            editor
              .chain()
              .focus()
              .updateAttributes('page', { size: e.target.value })
              .run()
          }
        >
          <option value="a4">A4</option>
          <option value="letter">Letter</option>
        </select>

        <button onClick={() => window.print()}>
          Print / PDF
        </button>
      </div>

      <div className="editor-viewport">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
