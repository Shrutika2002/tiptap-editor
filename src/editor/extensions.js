import StarterKit from "@tiptap/starter-kit"
import { Document } from "../node/Document"
import { Page } from "../node/Page"
import { PageBreak } from "../node/PageBreak"

export const extensions = [
  StarterKit.configure({
    document: false,
  }),
  Document,
  Page,
  PageBreak,
]
