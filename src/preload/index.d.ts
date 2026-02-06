//dev:config changes

import { CreateNote, DeleteNote, GetNotes, ReadNote, WriteNote } from "@shared/types"

//import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    //electron: ElectronAPI
    context: {
      //location timing 1
      //for the date chgnage based on os location
      locale: string,
      getNotes: GetNotes,
      readNote: ReadNote,
      writeNote: WriteNote,
      createNote: CreateNote,
      deleteNote: DeleteNote

    }
  }
}
