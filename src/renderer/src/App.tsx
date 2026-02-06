import { useEffect, useRef } from "react"
import { Content, NotePreviewList, RootLayout, Sidebar } from "./components"
import ActionsButtonRow from "./components/ActionsButtonRow"
import DraggableTopbar from "./components/DraggableTopbar"
import FloatingNoteTitle from "./components/FloatingNoteTitle"
import TextEditor from "./components/TextEditor"
import ThemeToggleButton from "./components/button/ThemeToggleButton"
import WordCount from "./components/WordCount"
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts"
import { initializeTheme } from "./store/themeStore"
import { MDXEditorMethods } from "@mdxeditor/editor"


const App=()=> {
  //scroll reset
  const contentContainerRef=useRef<HTMLDivElement>(null)
  const editorRef = useRef<MDXEditorMethods>(null)

  // Initialize theme on mount
  useEffect(() => {
    initializeTheme()
  }, [])

  // Register keyboard shortcuts
  useKeyboardShortcuts({ editorRef })

  const resetScroll=()=>{
    contentContainerRef.current?.scrollTo(0,0)
  }

  return (
    <>
    <DraggableTopbar/>
    <RootLayout>
      <Sidebar className="p-2">
        <ActionsButtonRow className="flex justify-between mt-1"/>
        <NotePreviewList className="mt-3 space-y-1" onSelect={resetScroll}/>

      </Sidebar>
              <Content ref={contentContainerRef}className="border-l border-zinc-900/50 border-l-white-/20 ">
              <FloatingNoteTitle className="pt-2"/>
              <TextEditor editorRef={editorRef}/>
              <WordCount className="fixed bottom-6 right-6 px-3 py-1.5 rounded-full bg-zinc-800/80 backdrop-blur-sm"/>
          </Content> 
    </RootLayout>
    <ThemeToggleButton />
    </>
  )
}

export default App

