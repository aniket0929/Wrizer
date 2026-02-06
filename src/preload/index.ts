import { CreateNote, DeleteNote, GetNotes, ReadNote, WriteNote } from '@shared/types'
import { contextBridge, ipcRenderer } from 'electron'


//dev:config changes
if (!process.contextIsolated) {
  throw new Error('context isolation must be enabled in the browser window')
}


try {
  contextBridge.exposeInMainWorld('context', {
    //location timing 2
    //navigator ---return info about useragent--os
    //language---locale of the undeline env
    locale: navigator.language,
    //expose ipc object to renderer process
    getNotes: (...args: Parameters<GetNotes>) => ipcRenderer.invoke('getNotes', ...args),
    readNote: (...args: Parameters<ReadNote>) => ipcRenderer.invoke('readNote', ...args),
    writeNote: (...args: Parameters<WriteNote>) => ipcRenderer.invoke('writeNote', ...args),
    createNote: (...args: Parameters<CreateNote>) => ipcRenderer.invoke('createNote', ...args),
    deleteNote: (...args: Parameters<DeleteNote>) => ipcRenderer.invoke('deleteNote', ...args),



  })
} catch (error) {
  console.error(error)
}