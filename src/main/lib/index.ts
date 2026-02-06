import { appDirectoryName, fileEncoding, welcomeNoteFilename } from "@shared/constants"
import { NoteInfo } from "@shared/models"
import { CreateNote, DeleteNote, GetNotes, ReadNote, WriteNote } from "@shared/types"
import { dialog } from "electron"
import { ensureDir, readdir, readFile, remove, stat, writeFile } from "fs-extra"
import { homedir } from "os"
import path from "path"
import { isEmpty } from "lodash"
import welcomeNoteFile from '../../../resources/welcomeNote.md?asset'

export const getRootDir = () => {
    return path.join(homedir(), appDirectoryName)
}

export const getNotes: GetNotes = async () => {
    const rootDir = getRootDir()

    await ensureDir(rootDir)

    const notesFileNames = await readdir(rootDir, {
        encoding: fileEncoding,
        withFileTypes: false,
    })

    //onlty .md will be our notttes

    const notes = notesFileNames.filter((fileName) => fileName.endsWith('.md'))

    if (isEmpty(notes)) {
        console.info('No notes found, creating a welcome note')

        const content = await readFile(welcomeNoteFile, { encoding: fileEncoding })

        await writeFile(path.join(rootDir, welcomeNoteFilename), content, { encoding: fileEncoding })

        notes.push(welcomeNoteFilename)
    }

    return Promise.all(notes.map(getNoteInfoFromFileName))
}

export const getNoteInfoFromFileName = async (fileName: string): Promise<NoteInfo> => {
    const fileStats = await stat(path.join(getRootDir(), fileName))


    return {
        title: fileName.replace(/\.md$/, ''),
        lastEditTime: fileStats.mtimeMs
    }

}

//rreadnote 
export const readNote: ReadNote = async (filename: string) => {
    const rootDir = getRootDir()

    return readFile(path.join(rootDir, `${filename}.md`), { encoding: fileEncoding })
}

//
export const writeNote: WriteNote = async (filename, content) => {
    const rootDir = getRootDir()

    console.info(`Writing note ${filename}`)
    return writeFile(path.join(rootDir, `${filename}.md`), content, { encoding: fileEncoding })
}


//create note 

export const createNote: CreateNote = async () => {
    const rootDir = getRootDir()

    await ensureDir(rootDir)

    const { filePath, canceled } = await dialog.showSaveDialog(
        {
            title: 'New Note',
            defaultPath: path.join(rootDir, 'Untitled.md'),
            buttonLabel: 'Create',
            properties: ['showOverwriteConfirmation'],
            showsTagField: false,
            filters: [{ name: 'Markdown', extensions: ['md'] }]
        }
    )


    if (canceled || !filePath) {
        console.info('Note creation canceled')
        return false
    }

    const { name: filename, dir: parentDir } = path.parse(filePath)

    // Normalize paths for comparison (handles different path separators and case sensitivity)
    const normalizedParentDir = path.normalize(parentDir).toLowerCase()
    const normalizedRootDir = path.normalize(rootDir).toLowerCase()

    if (normalizedParentDir !== normalizedRootDir) {
        await dialog.showMessageBox({
            type: 'error',
            title: 'Creation failed',
            message: `All notes must be saved under ${rootDir}.
                Avoid using other directories!`
        })

        return false
    }
    console.info(`Creating note: ${filePath}`)
    await writeFile(filePath, '')

    return filename
}


//deleter note 

export const deleteNote: DeleteNote = async (filename) => {

    const rootDir = getRootDir()

    const { response } = await dialog.showMessageBox({
        type: 'question',
        title: 'Delete note',
        message: `Are you sure you want to delete ${filename}?`,
        buttons: ['Delete', 'Cancel'], // 0 is Delete, 1 is Cancel
        defaultId: 1,
        cancelId: 1
    })

    if (response === 1) {
        console.info('Note deletion canceled')
        return false
    }

    console.info(`Deleting note: ${filename}`)
    await remove(path.join(rootDir, `${filename}.md`))
    return true


}