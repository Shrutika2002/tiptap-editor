import { Plugin } from 'prosemirror-state'

/**
 * Maximum number of block nodes allowed per page.
 * This is a SAFE structural limit (not pixels, not chars).
 */
const MAX_BLOCKS_PER_PAGE = 18

export const PaginationPlugin = new Plugin({
  appendTransaction(transactions, oldState, newState) {
    // Only run when document actually changed
    if (!transactions.some(tr => tr.docChanged)) return null

    const { schema } = newState
    const page = schema.nodes.page
    const pageBreak = schema.nodes.pageBreak

    if (!page || !pageBreak) return null

    let tr = newState.tr
    let modified = false

    newState.doc.descendants((node, pos) => {
      if (node.type !== page) return

      // Collect block children of this page
      const blocks = []
      node.forEach((child, offset) => {
        blocks.push({
          node: child,
          pos: pos + offset + 1,
        })
      })

      if (blocks.length <= MAX_BLOCKS_PER_PAGE) return

      // Move ONLY the last block
      const lastBlock = blocks[blocks.length - 1]

      // 1. Remove last block from current page
      tr.delete(
        lastBlock.pos,
        lastBlock.pos + lastBlock.node.nodeSize
      )

      // 2. Insert page break at end of page
      const breakPos = pos + node.nodeSize - 1
      tr.insert(breakPos, pageBreak.create())

      // 3. Insert moved block after page break
      tr.insert(
        breakPos + 1,
        lastBlock.node.copy(lastBlock.node.content)
      )

      modified = true
    })

    return modified ? tr : null
  },
})
