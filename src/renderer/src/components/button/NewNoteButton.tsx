import { ActionButton, ActionButtonProps } from './ActionButton'
import { LuFolderOpen } from "react-icons/lu";
import { useSetAtom } from 'jotai';
import { createEmptyNoteAtom } from '@renderer/store';

const NewNoteButton = ({...props}:ActionButtonProps) => {
  const createEmptyNote=useSetAtom(createEmptyNoteAtom)

  const handleCreateNote= async()=>{
    await createEmptyNote()
  }
  return (
    <ActionButton onClick={handleCreateNote} {...props}><LuFolderOpen className='w-4 h-4 text-[var(--text-primary)]'/></ActionButton>
  )
}

export default NewNoteButton