import { useSetAtom, useAtomValue } from 'jotai'
import { useEffect } from 'react'
import { createEmptyNoteAtom, deleteNoteAtom, saveNoteAtom, selectedNoteAtom } from '@renderer/store'
import { MDXEditorMethods } from '@mdxeditor/editor'

type UseKeyboardShortcutsProps = {
  editorRef?: React.RefObject<MDXEditorMethods | null>
}

export const useKeyboardShortcuts = ({ editorRef }: UseKeyboardShortcutsProps = {}) => {
  const createNote = useSetAtom(createEmptyNoteAtom)
  const deleteNote = useSetAtom(deleteNoteAtom)
  const saveNote = useSetAtom(saveNoteAtom)
  const selectedNote = useAtomValue(selectedNoteAtom)

  useEffect(() => {
    const handleKeyDown = async (e: KeyboardEvent) => {
      const isMod = e.ctrlKey || e.metaKey

      // Ctrl/Cmd + N: New note
      if (isMod && e.key.toLowerCase() === 'n') {
        e.preventDefault()
        await createNote()
      }

      // Ctrl/Cmd + S: Save note
      if (isMod && e.key.toLowerCase() === 's') {
        e.preventDefault()
        if (selectedNote && editorRef?.current) {
          const content = editorRef.current.getMarkdown()
          if (content != null) {
            console.info('Force saving:', selectedNote.title)
            await saveNote(content)
          }
        }
      }

      // Ctrl/Cmd + Delete: Delete note
      if (isMod && e.key === 'Delete') {
        e.preventDefault()
        if (selectedNote) {
          await deleteNote()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [createNote, deleteNote, saveNote, selectedNote, editorRef])
}
