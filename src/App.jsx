import React from 'react'
import { NotesProvider } from './context/NotesContext'
import NoteInput from './components/NoteInput'
import NotesCount from './components/NotesCount'
import NoteList from './components/NoteList'

const App = () => {
  return (
   <NotesProvider>
    <h1>Notes Dashboard</h1>
    <NoteInput />
    <NotesCount/>
    <NoteList/>
   </NotesProvider>
  )
}

export default App