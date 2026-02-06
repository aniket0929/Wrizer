import  { ComponentProps } from 'react'
import NewNoteButton from './button/NewNoteButton'
import DeleteNoteButton from './button/DeleteNoteButton'

const ActionsButtonRow = ({...props}:ComponentProps<'div'>) => {
  return (
    <div {...props}>
        <NewNoteButton/>
        <DeleteNoteButton/>
    </div>
  )
}

export default ActionsButtonRow