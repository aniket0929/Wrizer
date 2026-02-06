import { useAtomValue } from 'jotai'
import { selectedNoteAtom } from '@renderer/store'
import { liveEditorContentAtom } from '@renderer/store/editorStore'
import { useMemo } from 'react'

type WordCountProps = {
  className?: string
}

const WordCount = ({ className }: WordCountProps) => {
  const selectedNote = useAtomValue(selectedNoteAtom)
  const liveContent = useAtomValue(liveEditorContentAtom)

  const { words, characters } = useMemo(() => {
    // Use live content if available, otherwise fall back to saved content
    const content = liveContent || selectedNote?.content || ''
    
    if (!content) {
      return { words: 0, characters: 0 }
    }

    const characters = content.length
    const words = content
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length

    return { words, characters }
  }, [liveContent, selectedNote?.content])

  if (!selectedNote) return null

  return (
    <div className={`text-xs text-white bg-zinc-600 border border-zinc-500 ${className || ''}`}>
      <span>{words} words</span>
      <span className="mx-2">•</span>
      <span>{characters} characters</span>
    </div>
  )
}

export default WordCount
