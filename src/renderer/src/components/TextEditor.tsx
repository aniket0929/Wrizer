import { headingsPlugin, listsPlugin, markdownShortcutPlugin, MDXEditor, MDXEditorMethods, quotePlugin } from '@mdxeditor/editor'
import { useTextEditor } from '@renderer/hooks/useTexrtEditor'
import { liveEditorContentAtom } from '@renderer/store/editorStore'
import { useSetAtom } from 'jotai'
import React, { useEffect } from 'react'

type TextEditorProps = {
  editorRef?: React.RefObject<MDXEditorMethods | null>
}

const TextEditor = ({ editorRef: externalRef }: TextEditorProps) => {
  const {editorRef: internalRef,selectedNote,handleAutoSaving,handleBlur}=useTextEditor()
  const setLiveContent = useSetAtom(liveEditorContentAtom)
  
  // Use external ref if provided, otherwise use internal ref
  const ref = externalRef || internalRef

  // Initialize live content when note is selected
  useEffect(() => {
    if (selectedNote?.content) {
      setLiveContent(selectedNote.content)
    }
  }, [selectedNote?.title])

  // Handle content changes - update live content immediately
  const handleChange = (content: string) => {
    setLiveContent(content) // Update immediately for word count
    handleAutoSaving(content) // Throttled save
  }

  if(!selectedNote) return null
  return (
    <MDXEditor 
    ref={ref}
    key={selectedNote.title}
    markdown={selectedNote.content}
    onChange={handleChange}
    onBlur={handleBlur}
    plugins={[headingsPlugin(),listsPlugin(),quotePlugin(),markdownShortcutPlugin()]}
    contentEditableClassName="outline-none min-h-screen max-w-none text-large px-8 py-5 caret-yellow-500 
    prose prose-invert prose-p:my-3 prose-p:leading-relaxed prose-headings:my-4
  prose-blockquote:my-4 prose-ul:my-2 prose-li:my-0 prose-code:px-1 prose-code:text-red-500
  prose-code:before:content-[''] prose-code:after:content-[''] "/>
  )
}

export default TextEditor