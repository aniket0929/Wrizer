import { atom } from "jotai"

// Atom to track live editor content for real-time word count
export const liveEditorContentAtom = atom<string>('')
